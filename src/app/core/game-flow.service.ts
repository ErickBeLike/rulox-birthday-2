import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type GameScene = 'intro' | 'zeroranger' | 'results' | 'epilogue';

export interface LevelStats {
  time: number;
  score: number;
  enemiesDefeated: number;
  damageReceived: number;
  deaths: number;
  skipped: boolean;
  won: boolean;
}

@Injectable({ providedIn: 'root' })
export class GameFlowService {
  private readonly sceneSubject = new BehaviorSubject<GameScene>('intro');
  readonly scene$ = this.sceneSubject.asObservable();

  private readonly statsSubject = new BehaviorSubject<LevelStats>({
    time: 0, score: 0, enemiesDefeated: 0, damageReceived: 0, deaths: 0, skipped: false, won: false
  });
  readonly stats$ = this.statsSubject.asObservable();

  get scene(): GameScene { return this.sceneSubject.value; }
  get stats(): LevelStats { return this.statsSubject.value; }

  setScene(scene: GameScene): void {
    this.sceneSubject.next(scene);
  }

  setStats(stats: LevelStats): void {
    this.statsSubject.next(stats);
  }

  reset(): void {
    this.statsSubject.next({ time: 0, score: 0, enemiesDefeated: 0, damageReceived: 0, deaths: 0, skipped: false, won: false });
    this.sceneSubject.next('intro');
  }
}
