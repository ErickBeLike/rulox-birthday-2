import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpilogueComponent } from './epilogue.component';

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
});
