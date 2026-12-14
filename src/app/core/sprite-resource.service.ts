import { Injectable } from '@angular/core';
import { parseGIF, decompressFrames } from 'gifuct-js';

export interface AnimatedGif {
  width: number;
  height: number;
  frames: Array<{ canvas: HTMLCanvasElement; delay: number }>;
}

@Injectable({ providedIn: 'root' })
export class SpriteResourceService {
  readonly images = new Map<string, HTMLImageElement>();
  readonly loading = new Map<string, Promise<HTMLImageElement>>();
  readonly animatedGifs = new Map<string, AnimatedGif>();
  loadingProgress = 0;
  loadingError: string | null = null;

  loadMany(paths: string[]): Promise<Map<string, HTMLImageElement>> {
    const unique = [...new Set(paths)];
    let completed = 0;
    this.loadingProgress = 0;
    this.loadingError = null;
    const tasks = unique.map(path => this.load(path).then(image => {
      completed++;
      this.loadingProgress = completed / unique.length;
      return [path, image] as const;
    }).catch(error => {
      this.loadingError = path;
      throw error;
    }));
    return Promise.all(tasks).then(entries => new Map(entries));
  }

  load(path: string): Promise<HTMLImageElement> {
    const existing = this.images.get(path);
    if (existing) return Promise.resolve(existing);
    const pending = this.loading.get(path);
    if (pending) return pending;

    const promise = new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        this.images.set(path, image);
        this.loading.delete(path);
        if (path.toLowerCase().endsWith('.gif')) void this.decodeGif(path);
        resolve(image);
      };
      image.onerror = () => { this.loading.delete(path); reject(new Error(`Failed to load sprite: ${path}`)); };
      image.src = path;
    });
    this.loading.set(path, promise);
    return promise;
  }

  get(path: string): HTMLImageElement | undefined {
    return this.images.get(path);
  }

  drawAnimatedGif(ctx: CanvasRenderingContext2D, path: string, elapsedSeconds: number, dx: number, dy: number, width: number, height: number): boolean {
    const gif = this.animatedGifs.get(path);
    if (!gif || gif.frames.length === 0) return false;

    let elapsed = (elapsedSeconds * 1000) % gif.frames.reduce((total, frame) => total + frame.delay, 0);
    let frame = gif.frames[0];
    for (const candidate of gif.frames) {
      if (elapsed < candidate.delay) {
        frame = candidate;
        break;
      }
      elapsed -= candidate.delay;
    }
    ctx.drawImage(frame.canvas, dx, dy, width, height);
    return true;
  }

  private async decodeGif(path: string): Promise<void> {
    if (this.animatedGifs.has(path)) return;
    try {
      const response = await fetch(path);
      if (!response.ok) throw new Error(`Failed to fetch GIF: ${path}`);
      const gif = parseGIF(await response.arrayBuffer());
      const frames = decompressFrames(gif, true) as GifFrame[];
      const width = gif.lsd.width;
      const height = gif.lsd.height;
      if (!width || !height || frames.length === 0) return;

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      if (!context) return;

      const animatedFrames: Array<{ canvas: HTMLCanvasElement; delay: number }> = [];
      for (const frame of frames) {
        const restoreCanvas = frame.disposalType === 3
          ? this.copyCanvas(canvas)
          : undefined;

        const patch = new ImageData(frame.patch, frame.dims.width, frame.dims.height);
        context.putImageData(patch, frame.dims.left, frame.dims.top);

        const frameCanvas = this.copyCanvas(canvas);
        animatedFrames.push({
          canvas: frameCanvas,
          delay: Number.isFinite(frame.delay) && frame.delay! > 0 ? frame.delay! : 100
        });

        if (frame.disposalType === 2) {
          context.clearRect(frame.dims.left, frame.dims.top, frame.dims.width, frame.dims.height);
        } else if (frame.disposalType === 3 && restoreCanvas) {
          context.clearRect(0, 0, width, height);
          context.drawImage(restoreCanvas, 0, 0);
        }
      }
      this.animatedGifs.set(path, { width, height, frames: animatedFrames });
    } catch {
      this.animatedGifs.delete(path);
    }
  }

  private copyCanvas(source: HTMLCanvasElement): HTMLCanvasElement {
    const copy = document.createElement('canvas');
    copy.width = source.width;
    copy.height = source.height;
    copy.getContext('2d')?.drawImage(source, 0, 0);
    return copy;
  }
}

interface GifFrame {
  dims: { left: number; top: number; width: number; height: number };
  patch: Uint8ClampedArray;
  delay?: number;
  disposalType?: number;
}
