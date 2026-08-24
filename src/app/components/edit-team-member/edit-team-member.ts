import { CommonModule } from '@angular/common';
import {
  Component,
  OnInit
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  ActivatedRoute,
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
  selector: 'app-edit-team-member',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './edit-team-member.html',
  styleUrl: './edit-team-member.css'
})
export class EditTeamMemberComponent implements OnInit {

  member?: TeamMember;

  missions: Mission[] = [];

  skillText = '';

  isSubmitting = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private teamService: TeamService,
    private missionsService: MissionsService
  ) {}

  ngOnInit(): void {
    this.loadMissions();
    this.loadMember();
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

  private loadMember(): void {

    const id =
      Number(
        this.route.snapshot.paramMap.get('id')
      );

    this.teamService
      .getMemberById(id)
      .subscribe({
        next: member => {

          if (!member) {
            this.router.navigate(['/team']);
            return;
          }

          this.member = {
            ...member,
            missionIds: [
              ...member.missionIds
            ],
            skills: [
              ...member.skills
            ]
          };

        },

        error: error => {

          console.error(
            'Unable to load team member:',
            error
          );

          this.router.navigate(['/team']);
        }
      });

  }

  toggleMission(
    missionId: number
  ): void {

    if (!this.member) {
      return;
    }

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
      ? this.member.missionIds.includes(
          missionId
        )
      : false;
  }

  addSkill(): void {

    if (!this.member) {
      return;
    }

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

    if (!this.member) {
      return;
    }

    this.member.skills.splice(
      index,
      1
    );
  }

  onUtilizationChange(): void {
    this.updateStatus();
  }

  private updateStatus(): void {

    if (!this.member) {
      return;
    }

    if (
      this.member.status === 'Unavailable'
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

  updateMember(): void {

    if (!this.member) {
      return;
    }

    this.updateStatus();

    this.isSubmitting = true;

    this.teamService
      .updateMember(this.member)
      .subscribe({
        next: () => {

          this.isSubmitting = false;

          this.router.navigate([
            '/team'
          ]);

        },

        error: error => {

          console.error(
            'Unable to update team member:',
            error
          );

          this.isSubmitting = false;

        }
      });

  }

}