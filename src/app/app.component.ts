import { Component, OnDestroy } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { GameFlowService, GameScene } from './core/game-flow.service';
import { IntroComponent } from './features/intro/intro.component';
import { ZeroRangerComponent } from './features/zeroranger/zeroranger.component';
import { ResultsComponent } from './features/results/results.component';
import { EpilogueComponent } from './features/epilogue/epilogue.component';
import { TransitionEffectComponent } from './shared/transition-effect/transition-effect.component';
import { AudioManagerService } from './core/audio-manager.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AsyncPipe, IntroComponent, ZeroRangerComponent, ResultsComponent, EpilogueComponent, TransitionEffectComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnDestroy {
  started = false;
  transitioning = false;
  transitionLabel = '';

  private sceneSubscription: Subscription;
  private transitionTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(readonly flow: GameFlowService, private audio: AudioManagerService) {
    let previous = flow.scene;
    this.sceneSubscription = flow.scene$.subscribe(scene => {
      if (scene === 'epilogue') this.audio.playScene('epilogue');
      else if (scene === 'results') this.audio.playScene('victory');
      else if (scene === 'zeroranger') this.audio.playScene('menu');
      else if (scene === 'intro') {
        this.audio.stopMusic();
        if (this.started) this.started = false;
      }
      if (scene !== previous) {
        previous = scene;
        this.transitionLabel = scene === 'zeroranger' ? 'ZERO RANGER' : scene === 'results' ? 'MISSION COMPLETE' : scene === 'epilogue' ? 'EPILOGUE' : '';
        this.transitioning = true;
        if (this.transitionTimer) clearTimeout(this.transitionTimer);
        this.transitionTimer = setTimeout(() => { this.transitioning = false; }, 620);
      }
    });
  }

  ngOnDestroy(): void {
    this.sceneSubscription.unsubscribe();
    if (this.transitionTimer) clearTimeout(this.transitionTimer);
  }

  start(): void {
    this.started = true;
  }

  reset(): void {
    this.audio.stopMusic();
    this.flow.reset();
  }
}
