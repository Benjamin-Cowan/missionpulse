import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewRisk } from './new-risk';

describe('NewRisk', () => {
  let component: NewRisk;
  let fixture: ComponentFixture<NewRisk>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewRisk]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewRisk);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
