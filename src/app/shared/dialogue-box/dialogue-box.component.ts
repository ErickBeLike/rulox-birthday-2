import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges } from '@angular/core';

export interface DialogueLine {
  speaker: string;
  text: string;
  image?: string;
}

@Component({
  selector: 'app-dialogue-box',
  standalone: true,
  imports: [],
  templateUrl: './dialogue-box.component.html',
  styleUrl: './dialogue-box.component.css'
})
export class DialogueBoxComponent implements OnChanges, OnDestroy {
  @Input() lines: DialogueLine[] = [];
  @Input() speed = 32;
  @Input() active = true;
  @Input() inactive = false;
  @Input() screenControlled = false;
  @Output() sequenceComplete = new EventEmitter<void>();
  @Output() inactiveClick = new EventEmitter<void>();
  @Output() lineStarted = new EventEmitter<DialogueLine>();

  index = 0;
  visibleText = '';
  private timer: ReturnType<typeof setInterval> | null = null;
  private completionEmitted = false;

  get current(): DialogueLine | undefined { return this.lines[this.index]; }

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['lines']) return;
    this.index = 0;
    if (this.lines.length) this.startLine();
    else { this.clearTimer(); this.visibleText = ''; }
  }

  ngOnDestroy(): void { this.clearTimer(); }

  onClick(): void {
    if (this.screenControlled) return;
    if (this.active) this.advance();
    else this.inactiveClick.emit();
  }

  advance(): void {
    if (!this.active || !this.current) return;
    if (this.visibleText !== this.current.text) {
      this.visibleText = this.current.text;
      this.clearTimer();
      return;
    }
    if (this.index < this.lines.length - 1) {
      this.index++;
      this.startLine();
    } else if (!this.completionEmitted) {
      this.completionEmitted = true;
      this.sequenceComplete.emit();
    }
  }

  private startLine(): void {
    this.visibleText = '';
    this.clearTimer();
    this.completionEmitted = false;
    const text = this.current?.text ?? '';
    if (this.current) this.lineStarted.emit(this.current);
    if (text === '...') {
      this.visibleText = '...';
      return;
    }
    let position = 0;
    this.timer = setInterval(() => {
      position++;
      this.visibleText = text.slice(0, position);
      if (position >= text.length) this.clearTimer();
    }, this.speed);
  }

  private clearTimer(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }
}
