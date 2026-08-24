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
  Risk,
  RisksService
} from '../../services/risks.service';

import {
  Mission,
  MissionsService
} from '../../services/missions.service';

@Component({
  selector: 'app-new-risk',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './new-risk.html',
  styleUrl: './new-risk.css'
})
export class NewRiskComponent implements OnInit {

  missions: Mission[] = [];

  isSubmitting = false;

  risk: Omit<Risk, 'id'> = {

    title: '',

    code: '',

    description: '',

    missionId: 0,

    probability: 'Medium',

    impact: 'Medium',

    severity: 4,

    status: 'Open',

    owner: '',

    mitigationPlan: '',

    dateIdentified:
      new Date()
        .toISOString()
        .split('T')[0],

    targetResolutionDate: '',

    escalated: false
  };

  constructor(
    private risksService: RisksService,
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

          if (
            missions.length > 0 &&
            this.risk.missionId === 0
          ) {
            this.risk.missionId =
              missions[0].id;
          }

        },

        error: error => {

          console.error(
            'Unable to load missions:',
            error
          );

        }
      });
  }

  createRisk(): void {

    if (!this.isValid()) {
      return;
    }

    this.risk.severity =
      this.calculateSeverity();

    this.isSubmitting = true;

    this.risksService
      .createRisk(this.risk)
      .subscribe({
        next: () => {

          this.isSubmitting = false;

          this.router.navigate([
            '/risks'
          ]);

        },

        error: error => {

          console.error(
            'Unable to create risk:',
            error
          );

          this.isSubmitting = false;

        }
      });

  }

  calculateSeverity(): number {

    const probabilityScore = {
      Low: 1,
      Medium: 2,
      High: 3
    };

    const impactScore = {
      Low: 1,
      Medium: 2,
      High: 3,
      Critical: 4
    };

    return (
      probabilityScore[
        this.risk.probability
      ] *
      impactScore[
        this.risk.impact
      ]
    );

  }

  updateSeverity(): void {

    this.risk.severity =
      this.calculateSeverity();

  }

  private isValid(): boolean {

    return !!(
      this.risk.title.trim() &&
      this.risk.code.trim() &&
      this.risk.missionId &&
      this.risk.owner.trim() &&
      this.risk.targetResolutionDate
    );

  }

}