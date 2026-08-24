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
  Report,
  ReportsService
} from '../../services/reports.service';

import {
  Mission,
  MissionsService
} from '../../services/missions.service';

@Component({
  selector: 'app-new-report',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './new-report.html',
  styleUrl: './new-report.css'
})
export class NewReportComponent implements OnInit {

  missions: Mission[] = [];

  isSubmitting = false;

  recommendationText = '';

  report: Omit<Report, 'id'> = {
    title: '',
    code: '',

    type: 'Mission Performance',
    status: 'Draft',

    missionId: null,

    createdBy: '',

    createdDate:
      new Date()
        .toISOString()
        .split('T')[0],

    updatedDate:
      new Date()
        .toISOString()
        .split('T')[0],

    periodStart: '',
    periodEnd: '',

    summary: '',

    score: null,

    recommendations: [],

    archived: false
  };

  constructor(
    private reportsService: ReportsService,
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

  addRecommendation(): void {

    const recommendation =
      this.recommendationText.trim();

    if (!recommendation) {
      return;
    }

    this.report.recommendations.push(
      recommendation
    );

    this.recommendationText = '';

  }

  removeRecommendation(
    index: number
  ): void {

    this.report.recommendations.splice(
      index,
      1
    );

  }

  createReport(): void {

    if (!this.isValid()) {
      return;
    }

    this.isSubmitting = true;

    const today =
      new Date()
        .toISOString()
        .split('T')[0];

    this.report.createdDate =
      today;

    this.report.updatedDate =
      today;

    this.report.archived =
      this.report.status === 'Archived';

    this.reportsService
      .createReport(this.report)
      .subscribe({
        next: () => {

          this.isSubmitting = false;

          this.router.navigate([
            '/reports'
          ]);

        },

        error: error => {

          console.error(
            'Unable to create report:',
            error
          );

          this.isSubmitting = false;

        }
      });

  }

  private isValid(): boolean {

    return !!(
      this.report.title.trim() &&
      this.report.code.trim() &&
      this.report.createdBy.trim() &&
      this.report.periodStart &&
      this.report.periodEnd &&
      this.report.summary.trim()
    );

  }

}