import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamMemberDetails } from './team-member-details';

describe('TeamMemberDetails', () => {
  let component: TeamMemberDetails;
  let fixture: ComponentFixture<TeamMemberDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamMemberDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamMemberDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
