import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogueBoxComponent } from './dialogue-box.component';

describe('DialogueBoxComponent', () => {
  let component: DialogueBoxComponent;
  let fixture: ComponentFixture<DialogueBoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogueBoxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogueBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('completes the current line before advancing to the next one', () => {
    component.lines = [
      { speaker: 'ERICK', text: 'Primera línea' },
      { speaker: 'HOLLOW KNIGHT', text: 'Segunda línea' }
    ];
    fixture.detectChanges();

    component.advance();

    expect(component.visibleText).toBe('Primera línea');
    expect(component.index).toBe(0);

    component.advance();

    expect(component.index).toBe(1);
    expect(component.visibleText).toBe('');
  });

  it('emits completion only once for a completed line', () => {
    component.lines = [{ speaker: 'ERICK', text: 'Final' }];
    fixture.detectChanges();
    component.visibleText = 'Final';
    const emit = spyOn(component.sequenceComplete, 'emit');

    component.advance();
    component.advance();

    expect(emit).toHaveBeenCalledTimes(1);
  });

  it('delegates clicks on an inactive dialogue box', () => {
    component.active = false;
    const emit = spyOn(component.inactiveClick, 'emit');

    component.onClick();

    expect(emit).toHaveBeenCalledTimes(1);
  });
});
