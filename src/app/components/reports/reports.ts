import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  Report,
  ReportStatus,
  ReportType,
  ReportsService
} from '../../services/reports.service';

import {
  Mission,
  MissionsService
} from '../../services/missions.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class Reports implements OnInit {

  reports: Report[] = [];
  filteredReports: Report[] = [];

  missions: Mission[] = [];

  searchTerm = '';

  selectedType: ReportType | 'All' = 'All';

  selectedStatus: ReportStatus | 'All' = 'All';

  constructor(
    private reportsService: ReportsService,
    private missionsService: MissionsService
  ) {}

  ngOnInit(): void {
    this.loadMissions();
    this.loadReports();
  }

  private loadMissions(): void {
    this.missionsService
      .getMissions()
      .subscribe({
        next: (missions) => {
          this.missions = missions;
        },
        error: (error) => {
          console.error(
            'Unable to load missions:',
            error
          );
        }
      });
  }

  private loadReports(): void {
    this.reportsService
      .getReports()
      .subscribe({
        next: (reports) => {
          this.reports = reports;
          this.filteredReports = [...reports];
        },
        error: (error) => {
          console.error(
            'Unable to load reports:',
            error
          );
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

  applyFilters(): void {

    const term =
      this.searchTerm
        .trim()
        .toLowerCase();

    this.filteredReports =
      this.reports.filter(report => {

        const missionName =
          this.getMissionName(
            report.missionId
          ).toLowerCase();

        const matchesSearch =
          !term ||
          report.title
            .toLowerCase()
            .includes(term) ||
          report.code
            .toLowerCase()
            .includes(term) ||
          report.createdBy
            .toLowerCase()
            .includes(term) ||
          report.summary
            .toLowerCase()
            .includes(term) ||
          missionName.includes(term);

        const matchesType =
          this.selectedType === 'All' ||
          report.type === this.selectedType;

        const matchesStatus =
          this.selectedStatus === 'All' ||
          report.status === this.selectedStatus;

        return (
          matchesSearch &&
          matchesType &&
          matchesStatus
        );
      });

  }

  clearFilters(): void {

    this.searchTerm = '';
    this.selectedType = 'All';
    this.selectedStatus = 'All';

    this.filteredReports = [
      ...this.reports
    ];
  }

  markReady(id: number): void {

    this.reportsService
      .markReady(id)
      .subscribe({
        next: () => {
          this.loadReports();
        }
      });
  }

  archiveReport(id: number): void {

    this.reportsService
      .archiveReport(id)
      .subscribe({
        next: () => {
          this.loadReports();
        }
      });
  }

  get totalReports(): number {
    return this.reports.length;
  }

  get readyReports(): number {
    return this.reports.filter(
      report =>
        report.status === 'Ready'
    ).length;
  }

  get draftReports(): number {
    return this.reports.filter(
      report =>
        report.status === 'Draft'
    ).length;
  }

  get archivedReports(): number {
    return this.reports.filter(
      report =>
        report.status === 'Archived'
    ).length;
  }

  get afterActionReports(): number {
    return this.reports.filter(
      report =>
        report.type === 'After Action'
    ).length;
  }

}