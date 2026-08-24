import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

import {
  DashboardService,
  DashboardSummary,
  MissionReadiness,
  RiskItem,
  Milestone
} from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  summary?: DashboardSummary;

  readiness: MissionReadiness[] = [];

  risks: RiskItem[] = [];

  milestones: Milestone[] = [];

  constructor(
    private dashboardService: DashboardService
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  private loadDashboard(): void {

    this.dashboardService
      .getSummary()
      .subscribe(data => {
        this.summary = data;
      });

    this.dashboardService
      .getMissionReadiness()
      .subscribe(data => {
        this.readiness = data;
      });

    this.dashboardService
      .getCriticalRisks()
      .subscribe(data => {
        this.risks = data;
      });

    this.dashboardService
      .getUpcomingMilestones()
      .subscribe(data => {
        this.milestones = data;
      });
  }
  get readyCount(): number {
  return this.readiness.filter(
    mission => mission.status === 'Ready'
  ).length;
}

get atRiskCount(): number {
  return this.readiness.filter(
    mission => mission.status === 'At Risk'
  ).length;
}

get criticalCount(): number {
  return this.readiness.filter(
    mission => mission.status === 'Critical'
  ).length;
}
}