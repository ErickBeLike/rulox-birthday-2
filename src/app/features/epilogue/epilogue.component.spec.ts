import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpilogueComponent } from './epilogue.component';
import { STEAM_REWARD_URL } from '../../core/steam-reward';

describe('EpilogueComponent', () => {
  let component: EpilogueComponent;
  let fixture: ComponentFixture<EpilogueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EpilogueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EpilogueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('finishes typing on click and advances only one message on Enter', () => {
    component.phase = 'erick';
    fixture.detectChanges();

    const firstMessage = component.currentEntry?.text;
    const bubble = fixture.nativeElement.querySelector('.dialogue-shell') as HTMLElement;
    bubble.click();

    expect(component.currentEntry?.text).toBe(firstMessage);

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();

    expect(component.currentEntry?.text).toBe('No le hagas caso, manín. Solo está molesto de que no lo puse como temática principal.');
  });

  it('opens the same Steam reward URL from the EXIT dialog', () => {
    spyOn(window, 'open');
    component.requestExit();
    fixture.detectChanges();

    const claimButton = fixture.nativeElement.querySelector('.exit-joke button:nth-of-type(2)') as HTMLButtonElement;
    claimButton.click();

    expect(window.open).toHaveBeenCalledWith(STEAM_REWARD_URL, '_blank', 'noopener,noreferrer');
  });
});
