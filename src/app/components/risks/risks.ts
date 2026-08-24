import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  Risk,
  RiskImpact,
  RiskStatus,
  RisksService
} from '../../services/risks.service';

import {
  Mission,
  MissionsService
} from '../../services/missions.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-risks',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
     RouterLink
  ],
  templateUrl: './risks.html',
  styleUrl: './risks.css'
})
export class Risks implements OnInit {

  risks: Risk[] = [];
  filteredRisks: Risk[] = [];

  missions: Mission[] = [];

  searchTerm = '';

  selectedStatus: RiskStatus | 'All' = 'All';

  selectedImpact: RiskImpact | 'All' = 'All';

  constructor(
    private risksService: RisksService,
    private missionsService: MissionsService
  ) {}

  ngOnInit(): void {
    this.loadMissions();
    this.loadRisks();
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

  private loadRisks(): void {

    this.risksService
      .getRisks()
      .subscribe({
        next: (risks) => {
          this.risks = risks;
          this.filteredRisks = [...risks];
        },
        error: (error) => {
          console.error(
            'Unable to load risks:',
            error
          );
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

  applyFilters(): void {

    const term =
      this.searchTerm
        .trim()
        .toLowerCase();

    this.filteredRisks =
      this.risks.filter(risk => {

        const missionName =
          this.getMissionName(
            risk.missionId
          ).toLowerCase();

        const matchesSearch =
          !term ||
          risk.title
            .toLowerCase()
            .includes(term) ||
          risk.code
            .toLowerCase()
            .includes(term) ||
          risk.owner
            .toLowerCase()
            .includes(term) ||
          risk.description
            .toLowerCase()
            .includes(term) ||
          missionName.includes(term);

        const matchesStatus =
          this.selectedStatus === 'All' ||
          risk.status === this.selectedStatus;

        const matchesImpact =
          this.selectedImpact === 'All' ||
          risk.impact === this.selectedImpact;

        return (
          matchesSearch &&
          matchesStatus &&
          matchesImpact
        );

      });

  }

  clearFilters(): void {

    this.searchTerm = '';

    this.selectedStatus = 'All';

    this.selectedImpact = 'All';

    this.filteredRisks = [
      ...this.risks
    ];

  }

  resolveRisk(id: number): void {

    this.risksService
      .resolveRisk(id)
      .subscribe({
        next: () => {
          this.loadRisks();
        }
      });

  }

  toggleEscalation(id: number): void {

    this.risksService
      .toggleEscalation(id)
      .subscribe({
        next: () => {
          this.loadRisks();
        }
      });

  }

  get totalRisks(): number {
    return this.risks.length;
  }

  get criticalRisks(): number {

    return this.risks.filter(
      risk =>
        risk.impact === 'Critical' &&
        risk.status !== 'Resolved'
    ).length;

  }

  get highRisks(): number {

    return this.risks.filter(
      risk =>
        risk.impact === 'High' &&
        risk.status !== 'Resolved'
    ).length;

  }

  get openRisks(): number {

    return this.risks.filter(
      risk =>
        risk.status !== 'Resolved'
    ).length;

  }

  get resolvedRisks(): number {

    return this.risks.filter(
      risk =>
        risk.status === 'Resolved'
    ).length;

  }

}