import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Risks } from './risks';

describe('Risks', () => {
  let component: Risks;
  let fixture: ComponentFixture<Risks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Risks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Risks);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
