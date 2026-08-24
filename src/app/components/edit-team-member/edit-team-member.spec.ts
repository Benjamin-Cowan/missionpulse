import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTeamMember } from './edit-team-member';

describe('EditTeamMember', () => {
  let component: EditTeamMember;
  let fixture: ComponentFixture<EditTeamMember>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditTeamMember]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditTeamMember);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
