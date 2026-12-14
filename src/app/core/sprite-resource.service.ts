import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SpriteResourceService {
  readonly images = new Map<string, HTMLImageElement>();
  readonly loading = new Map<string, Promise<HTMLImageElement>>();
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
      image.onload = () => { this.images.set(path, image); this.loading.delete(path); resolve(image); };
      image.onerror = () => { this.loading.delete(path); reject(new Error(`Failed to load sprite: ${path}`)); };
      image.src = path;
    });
    this.loading.set(path, promise);
    return promise;
  }

  get(path: string): HTMLImageElement | undefined {
    return this.images.get(path);
  }
}
