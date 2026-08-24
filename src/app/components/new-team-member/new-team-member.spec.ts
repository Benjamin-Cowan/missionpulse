import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewTeamMember } from './new-team-member';

describe('NewTeamMember', () => {
  let component: NewTeamMember;
  let fixture: ComponentFixture<NewTeamMember>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewTeamMember]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewTeamMember);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
