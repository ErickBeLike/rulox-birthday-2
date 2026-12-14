import { ComponentFixture, TestBed } from '@angular/core/testing';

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
});
