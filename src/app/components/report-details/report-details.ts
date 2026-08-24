import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import {
  Report,
  ReportsService
} from '../../services/reports.service';

import {
  Mission,
  MissionsService
} from '../../services/missions.service';

@Component({
  selector: 'app-report-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './report-details.html',
  styleUrl: './report-details.css'
})
export class ReportDetailsComponent implements OnInit {

  report?: Report;

  missions: Mission[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private reportsService: ReportsService,
    private missionsService: MissionsService
  ) {}

  ngOnInit(): void {

    this.loadMissions();

    const id =
      Number(
        this.route.snapshot.paramMap.get('id')
      );

    this.reportsService
      .getReportById(id)
      .subscribe({
        next: report => {

          if (!report) {
            this.router.navigate(['/reports']);
            return;
          }

          this.report = report;
        },

        error: error => {

          console.error(
            'Unable to load report:',
            error
          );

          this.router.navigate(['/reports']);
        }
      });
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

  getMissionName(
    missionId: number | null
  ): string {

    if (missionId === null) {
      return 'All Missions';
    }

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
    missionId: number | null
  ): string {

    if (missionId === null) {
      return 'Portfolio';
    }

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