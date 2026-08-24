import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewResource } from './new-resource';

describe('NewResource', () => {
  let component: NewResource;
  let fixture: ComponentFixture<NewResource>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewResource]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewResource);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
