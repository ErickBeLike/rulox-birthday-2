import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransitionEffectComponent } from './transition-effect.component';

describe('TransitionEffectComponent', () => {
  let component: TransitionEffectComponent;
  let fixture: ComponentFixture<TransitionEffectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransitionEffectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransitionEffectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
