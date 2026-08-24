import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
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
  selector: 'app-team-member-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './team-member-details.html',
  styleUrl: './team-member-details.css'
})
export class TeamMemberDetailsComponent implements OnInit {

  member?: TeamMember;

  missions: Mission[] = [];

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

          this.member = member;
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

  getMissionName(
    missionId: number
  ): string {

    const mission =
      this.missions.find(
        mission =>
          mission.id === missionId
      );

    return mission
      ? mission.name
      : 'Unknown Mission';
  }

  getMissionCode(
    missionId: number
  ): string {

    const mission =
      this.missions.find(
        mission =>
          mission.id === missionId
      );

    return mission
      ? mission.code
      : 'N/A';
  }

}