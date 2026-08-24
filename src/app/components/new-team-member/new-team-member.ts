import { CommonModule } from '@angular/common';
import {
  Component,
  OnInit
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import {
  TeamMember,
  TeamService
} from '../../services/team.service';

import {
  Mission,
  MissionsService
} from '../../services/missions.service';

@Component({
  selector: 'app-new-team-member',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './new-team-member.html',
  styleUrl: './new-team-member.css'
})
export class NewTeamMemberComponent implements OnInit {

  missions: Mission[] = [];

  isSubmitting = false;

  skillText = '';

  member: Omit<TeamMember, 'id'> = {
    name: '',
    employeeId: '',

    email: '',
    phone: '',

    role: 'Analyst',
    status: 'Available',

    missionIds: [],

    location: '',

    utilization: 0,
    capacity: 100,

    skills: [],

    lastUpdated:
      new Date()
        .toISOString()
        .split('T')[0]
  };

  constructor(
    private teamService: TeamService,
    private missionsService: MissionsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadMissions();
  }

  private loadMissions(): void {

    this.missionsService
      .getMissions()
      .subscribe({
        next: missions => {
          this.missions = missions;
        },

        error: error => {
          console.error(
            'Unable to load missions:',
            error
          );
        }
      });

  }

  toggleMission(
    missionId: number
  ): void {

    const index =
      this.member.missionIds.indexOf(
        missionId
      );

    if (index === -1) {

      this.member.missionIds.push(
        missionId
      );

    } else {

      this.member.missionIds.splice(
        index,
        1
      );

    }

    this.updateStatus();
  }

  isMissionSelected(
    missionId: number
  ): boolean {

    return this.member
      .missionIds
      .includes(missionId);
  }

  addSkill(): void {

    const skill =
      this.skillText.trim();

    if (!skill) {
      return;
    }

    if (
      !this.member.skills.includes(
        skill
      )
    ) {
      this.member.skills.push(
        skill
      );
    }

    this.skillText = '';
  }

  removeSkill(
    index: number
  ): void {

    this.member.skills.splice(
      index,
      1
    );
  }

  onUtilizationChange(): void {
    this.updateStatus();
  }

  private updateStatus(): void {

    if (
      this.member.status ===
      'Unavailable'
    ) {
      return;
    }

    if (
      this.member.missionIds.length === 0
    ) {

      this.member.status =
        'Available';

      return;
    }

    if (
      this.member.utilization >= 95
    ) {

      this.member.status =
        'At Capacity';

      return;
    }

    this.member.status =
      'Assigned';
  }

  createMember(): void {

    if (!this.isValid()) {
      return;
    }

    this.updateStatus();

    this.member.lastUpdated =
      new Date()
        .toISOString()
        .split('T')[0];

    this.isSubmitting = true;

    this.teamService
      .createMember(this.member)
      .subscribe({
        next: () => {

          this.isSubmitting = false;

          this.router.navigate([
            '/team'
          ]);

        },

        error: error => {

          console.error(
            'Unable to add team member:',
            error
          );

          this.isSubmitting = false;

        }
      });

  }

  private isValid(): boolean {

    return !!(
      this.member.name.trim() &&
      this.member.employeeId.trim() &&
      this.member.email.trim() &&
      this.member.location.trim()
    );

  }

}