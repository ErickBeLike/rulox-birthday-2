import { Component, OnDestroy, OnInit } from '@angular/core';
import { DialogueBoxComponent, DialogueLine } from '../../shared/dialogue-box/dialogue-box.component';
import { GameFlowService } from '../../core/game-flow.service';
import { AudioManagerService } from '../../core/audio-manager.service';

@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [DialogueBoxComponent],
  templateUrl: './intro.component.html',
  styleUrl: './intro.component.css'
})
export class IntroComponent implements OnInit, OnDestroy {
  revealed = false;
  private revealTimer: ReturnType<typeof setTimeout> | null = null;

  lines: DialogueLine[] = [
    { speaker: 'HOLLOW KNIGHT', text: 'Cómo pasa el tiempo, ¿eh?', image: '/assets/characters/hollow-knight.png' },
    { speaker: 'HOLLOW KNIGHT', text: 'Dicen que con la edad se van perdiendo los buenos reflejos...', image: '/assets/characters/hollow-knight.png' },
    { speaker: 'HOLLOW KNIGHT', text: 'Veamos si es cierto.', image: '/assets/characters/hollow-knight.png' },
    { speaker: 'HOLLOW KNIGHT', text: '...', image: '/assets/characters/hollow-knight.png' },
    { speaker: 'HOLLOW KNIGHT', text: 'Buena suerte.', image: '/assets/characters/hollow-knight.png' }
  ];

  constructor(private flow: GameFlowService, private audio: AudioManagerService) {}

  ngOnInit(): void {
    this.revealTimer = setTimeout(() => {
      this.revealed = true;
      this.audio.playScene('intro');
    }, 2000);
  }

  ngOnDestroy(): void {
    if (this.revealTimer) clearTimeout(this.revealTimer);
  }

  beginGame(): void {
    this.flow.setScene('zeroranger');
  }
}
