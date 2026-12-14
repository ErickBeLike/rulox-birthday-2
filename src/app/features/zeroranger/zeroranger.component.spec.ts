import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GameFlowService } from '../../core/game-flow.service';

import { ZeroRangerComponent } from './zeroranger.component';

describe('ZerorangerComponent', () => {
  let component: ZeroRangerComponent;
  let fixture: ComponentFixture<ZeroRangerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZeroRangerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZeroRangerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the click-through messages after death SKIP and finishes with victory', () => {
    const flow = TestBed.inject(GameFlowService);
    component.gameOver = true;
    fixture.detectChanges();

    const skipButton = fixture.nativeElement.querySelector('.game-over button:last-child') as HTMLButtonElement;
    skipButton.click();
    fixture.detectChanges();

    expect(component.skipSequence).toBeTrue();
    expect(component.skipLines).toEqual([
      'Se supone que ese botón no se iba a usar.',
      'Pero ya veo que sí...',
      'En fin, tampoco podemos pedirle tanto a un gordo un año más viejo. JAJAJAJ'
    ]);
    expect(fixture.nativeElement.querySelector('.skip-hint')?.textContent).toContain('CLIC PARA AVANZAR');

    for (let i = 0; i < component.skipLines.length; i++) {
      (fixture.nativeElement.querySelector('.skip-overlay') as HTMLDivElement).click();
      fixture.detectChanges();
    }

    expect(flow.scene).toBe('results');
    expect(flow.stats.won).toBeTrue();
    expect(flow.stats.skipped).toBeTrue();
  });

  it('shows the same messages when skipping from the pause menu', () => {
    const flow = TestBed.inject(GameFlowService);
    component.paused = true;
    fixture.detectChanges();

    const skipButton = fixture.nativeElement.querySelector('.arcade-panel button:last-child') as HTMLButtonElement;
    skipButton.click();
    fixture.detectChanges();

    expect(component.paused).toBeFalse();
    expect(component.skipSequence).toBeTrue();
    for (let i = 0; i < component.skipLines.length; i++) {
      (fixture.nativeElement.querySelector('.skip-overlay') as HTMLDivElement).click();
      fixture.detectChanges();
    }

    expect(flow.scene).toBe('results');
    expect(flow.stats.won).toBeTrue();
  });
});
