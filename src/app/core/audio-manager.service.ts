import { Injectable, OnDestroy } from '@angular/core';

interface PendingLoop {
  path: string;
  volume: number;
  resumeOnly?: boolean;
}

@Injectable({ providedIn: 'root' })
export class AudioManagerService implements OnDestroy {
  readonly globalVolumeMultiplier = 0.8;
  private readonly music = new Audio();
  private musicPath = '';
  private pendingLoop: PendingLoop | null = null;
  private playbackGeneration = 0;
  private fadeTimer: ReturnType<typeof setInterval> | null = null;
  private musicTargetVolume = 0;
  private musicPaused = false;
  private readonly unlockEvents = ['pointerdown', 'keydown'] as const;

  constructor() {
    for (const eventName of this.unlockEvents) {
      window.addEventListener(eventName, this.unlock, { once: true });
    }
  }

  ngOnDestroy(): void {
    this.stopMusic();
    for (const eventName of this.unlockEvents) {
      window.removeEventListener(eventName, this.unlock);
    }
  }

  playLoop(path: string, volume = 0.5): void {
    if (this.musicPath === path) {
      this.clearFadeTimer();
      this.music.volume = this.musicTargetVolume;
      return;
    }

    this.stopMusic();
    this.pendingLoop = { path, volume };
    this.startLoop(path, volume, this.playbackGeneration);
  }

  stopMusic(): void {
    this.clearFadeTimer();
    this.playbackGeneration++;
    this.pendingLoop = null;
    this.musicPath = '';
    this.musicTargetVolume = 0;
    this.musicPaused = false;
    this.music.pause();
    this.music.currentTime = 0;
    this.music.removeAttribute('src');
    this.music.load();
  }

  pauseMusic(): void {
    if (!this.musicPath || this.musicPaused) return;
    this.clearFadeTimer();
    this.musicPaused = true;
    this.music.pause();
  }

  resumeMusic(): void {
    if (!this.musicPath || !this.musicPaused) return;
    this.musicPaused = false;
    const path = this.musicPath;
    const generation = this.playbackGeneration;
    void this.music.play().then(() => {
      if (this.musicPath === path && generation === this.playbackGeneration) {
        this.pendingLoop = null;
      }
    }).catch(() => {
      if (this.musicPath === path && generation === this.playbackGeneration) {
        this.pendingLoop = { path, volume: this.musicTargetVolume / this.globalVolumeMultiplier, resumeOnly: true };
      }
    });
  }

  fadeOutMusic(durationMs = 1000): void {
    if (!this.musicPath || durationMs <= 0) {
      this.stopMusic();
      return;
    }

    this.clearFadeTimer();
    const generation = this.playbackGeneration;
    const startVolume = this.music.volume;
    const startTime = Date.now();
    this.fadeTimer = setInterval(() => {
      if (generation !== this.playbackGeneration || !this.musicPath) {
        this.clearFadeTimer();
        return;
      }

      const progress = Math.min(1, (Date.now() - startTime) / durationMs);
      this.music.volume = startVolume * (1 - progress);
      if (progress === 1) this.stopMusic();
    }, 20);
  }

  playEffect(path: string, volume = 0.7): void {
    const effect = new Audio(path);
    effect.volume = volume * this.globalVolumeMultiplier;
    void effect.play().catch(() => undefined);
  }

  playScene(scene: 'intro' | 'menu' | 'gameplay' | 'victory' | 'epilogue'): void {
    if (scene === 'intro') this.playLoop('/assets/music/start-music.mp3', 0.45);
    else if (scene === 'menu') this.playLoop('/assets/music/menu-music.mp3', 0.45);
    else if (scene === 'gameplay') this.playLoop('/assets/music/bg-music.mp3', 0.5);
    else if (scene === 'victory') this.playLoop('/sounds/win-sound.mp3', 0.55);
    else this.stopMusic();
  }

  private readonly unlock = (): void => {
    if (this.pendingLoop && !this.musicPaused) {
      const pending = this.pendingLoop;
      this.pendingLoop = null;
      if (pending.resumeOnly) this.resumePendingLoop();
      else this.startLoop(pending.path, pending.volume, this.playbackGeneration);
    }
  };

  private startLoop(path: string, volume: number, generation: number): void {
    this.clearFadeTimer();
    this.music.pause();
    this.music.currentTime = 0;
    this.music.src = path;
    this.music.loop = true;
    this.music.volume = volume * this.globalVolumeMultiplier;
    this.musicTargetVolume = this.music.volume;
    this.musicPath = path;
    this.musicPaused = false;
    void this.music.play().then(() => {
      if (this.musicPath === path && generation === this.playbackGeneration) {
        this.pendingLoop = null;
      }
    }).catch(() => {
      if (this.musicPath === path && generation === this.playbackGeneration) {
        this.pendingLoop = { path, volume };
      }
    });
  }

  private clearFadeTimer(): void {
    if (!this.fadeTimer) return;
    clearInterval(this.fadeTimer);
    this.fadeTimer = null;
  }

  private resumePendingLoop():void {
    this.musicPaused=true;
    this.resumeMusic();
  }
}
