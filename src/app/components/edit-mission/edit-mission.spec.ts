import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditMission } from './edit-mission';

describe('EditMission', () => {
  let component: EditMission;
  let fixture: ComponentFixture<EditMission>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditMission]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditMission);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
