import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-character-sprite',
  standalone: true,
  imports: [],
  templateUrl: './character-sprite.component.html',
  styleUrl: './character-sprite.component.css'
})
export class CharacterSpriteComponent {
  @Input({ required: true }) src = '';
  @Input() alt = '';
  @Input() variant: 'idle' | 'enter' | 'hidden' = 'idle';
}
