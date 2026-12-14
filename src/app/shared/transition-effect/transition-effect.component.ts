import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-transition-effect',
  standalone: true,
  imports: [],
  templateUrl: './transition-effect.component.html',
  styleUrl: './transition-effect.component.css'
})
export class TransitionEffectComponent {
  @Input() active = false;
  @Input() label = '';
}
