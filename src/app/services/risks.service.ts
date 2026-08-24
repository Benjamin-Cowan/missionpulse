import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export type RiskProbability =
  | 'Low'
  | 'Medium'
  | 'High';

export type RiskImpact =
  | 'Low'
  | 'Medium'
  | 'High'
  | 'Critical';

export type RiskStatus =
  | 'Open'
  | 'Mitigating'
  | 'Monitoring'
  | 'Resolved';

export interface Risk {
  id: number;

  title: string;
  code: string;
  description: string;

  missionId: number;

  probability: RiskProbability;
  impact: RiskImpact;

  severity: number;

  status: RiskStatus;

  owner: string;
  mitigationPlan: string;

  dateIdentified: string;
  targetResolutionDate: string;

  escalated: boolean;
}

export interface RiskSummary {
  totalRisks: number;
  criticalRisks: number;
  highRisks: number;
  openRisks: number;
  resolvedRisks: number;
}

@Injectable({
  providedIn: 'root'
})
export class RisksService {

  private readonly storageKey = 'missionpulse_risks';

  private risks: Risk[] = [];

  private readonly defaultRisks: Risk[] = [
    {
      id: 1,
      title: 'Staffing shortage',
      code: 'RSK-001',
      description:
        'Mission staffing levels are below the required operational threshold.',
      missionId: 3,
      probability: 'High',
      impact: 'Critical',
      severity: 12,
      status: 'Mitigating',
      owner: 'Amanda Brooks',
      mitigationPlan:
        'Reallocate personnel from lower-priority missions and initiate contractor support.',
      dateIdentified: '2026-08-10',
      targetResolutionDate: '2026-09-05',
      escalated: true
    },
    {
      id: 2,
      title: 'Vendor delivery delay',
      code: 'RSK-002',
      description:
        'Critical technology delivery may miss the planned deployment milestone.',
      missionId: 2,
      probability: 'High',
      impact: 'High',
      severity: 9,
      status: 'Monitoring',
      owner: 'David Carter',
      mitigationPlan:
        'Identify alternate supplier options and adjust the implementation schedule.',
      dateIdentified: '2026-08-12',
      targetResolutionDate: '2026-09-12',
      escalated: true
    },
    {
      id: 3,
      title: 'Budget threshold approaching',
      code: 'RSK-003',
      description:
        'Current spending rate may exceed the approved mission budget.',
      missionId: 1,
      probability: 'Medium',
      impact: 'High',
      severity: 6,
      status: 'Monitoring',
      owner: 'Sarah Mitchell',
      mitigationPlan:
        'Review non-essential spending and rebalance remaining mission funds.',
      dateIdentified: '2026-08-15',
      targetResolutionDate: '2026-09-20',
      escalated: false
    },
    {
      id: 4,
      title: 'Communications capacity constraint',
      code: 'RSK-004',
      description:
        'Current communications capacity may not support peak mission activity.',
      missionId: 2,
      probability: 'Medium',
      impact: 'Medium',
      severity: 4,
      status: 'Open',
      owner: 'Nicole Harris',
      mitigationPlan:
        'Increase available communications bandwidth and establish backup channels.',
      dateIdentified: '2026-08-18',
      targetResolutionDate: '2026-10-01',
      escalated: false
    },
    {
      id: 5,
      title: 'Infrastructure dependency',
      code: 'RSK-005',
      description:
        'Mission success depends on infrastructure upgrades completing on schedule.',
      missionId: 4,
      probability: 'Low',
      impact: 'High',
      severity: 3,
      status: 'Monitoring',
      owner: 'Michael Turner',
      mitigationPlan:
        'Track infrastructure milestones weekly and prepare contingency deployment options.',
      dateIdentified: '2026-08-05',
      targetResolutionDate: '2026-09-30',
      escalated: false
    },
    {
      id: 6,
      title: 'Security control gap',
      code: 'RSK-006',
      description:
        'A required security control has not completed validation.',
      missionId: 7,
      probability: 'High',
      impact: 'Critical',
      severity: 12,
      status: 'Mitigating',
      owner: 'Nicole Harris',
      mitigationPlan:
        'Complete control validation and establish compensating controls until approval.',
      dateIdentified: '2026-08-20',
      targetResolutionDate: '2026-09-02',
      escalated: true
    },
    {
      id: 7,
      title: 'Resource scheduling conflict',
      code: 'RSK-007',
      description:
        'Shared personnel are scheduled across overlapping mission milestones.',
      missionId: 1,
      probability: 'Medium',
      impact: 'Medium',
      severity: 4,
      status: 'Open',
      owner: 'Sarah Mitchell',
      mitigationPlan:
        'Prioritize milestone-critical assignments and move lower-priority work.',
      dateIdentified: '2026-08-21',
      targetResolutionDate: '2026-09-15',
      escalated: false
    },
    {
      id: 8,
      title: 'Legacy system compatibility',
      code: 'RSK-008',
      description:
        'New mission technology may not fully integrate with legacy systems.',
      missionId: 3,
      probability: 'Medium',
      impact: 'High',
      severity: 6,
      status: 'Resolved',
      owner: 'James Wilson',
      mitigationPlan:
        'Implement compatibility layer and complete integration testing.',
      dateIdentified: '2026-07-18',
      targetResolutionDate: '2026-08-18',
      escalated: false
    }
  ];

  constructor() {
    this.loadRisks();
  }

  private loadRisks(): void {

    const storedRisks =
      localStorage.getItem(this.storageKey);

    if (storedRisks) {

      try {
        this.risks =
          JSON.parse(storedRisks) as Risk[];

        return;
      } catch (error) {
        console.error(
          'Unable to load risks:',
          error
        );
      }

    }

    this.risks = [
      ...this.defaultRisks
    ];

    this.saveRisks();
  }

  private saveRisks(): void {

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.risks)
    );

  }

  getRisks(): Observable<Risk[]> {
    return of([
      ...this.risks
    ]);
  }

  getRiskById(
    id: number
  ): Observable<Risk | undefined> {

    const risk =
      this.risks.find(
        risk => risk.id === id
      );

    return of(risk);
  }

  getRisksByMission(
    missionId: number
  ): Observable<Risk[]> {

    return of(
      this.risks.filter(
        risk =>
          risk.missionId === missionId
      )
    );
  }

  getRisksByStatus(
    status: RiskStatus
  ): Observable<Risk[]> {

    return of(
      this.risks.filter(
        risk =>
          risk.status === status
      )
    );
  }

  searchRisks(
    searchTerm: string
  ): Observable<Risk[]> {

    const term =
      searchTerm
        .trim()
        .toLowerCase();

    if (!term) {
      return of([
        ...this.risks
      ]);
    }

    return of(
      this.risks.filter(risk =>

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
          .includes(term)

      )
    );
  }

  getSummary():
    Observable<RiskSummary> {

    const totalRisks =
      this.risks.length;

    const criticalRisks =
      this.risks.filter(
        risk =>
          risk.impact === 'Critical' &&
          risk.status !== 'Resolved'
      ).length;

    const highRisks =
      this.risks.filter(
        risk =>
          risk.impact === 'High' &&
          risk.status !== 'Resolved'
      ).length;

    const openRisks =
      this.risks.filter(
        risk =>
          risk.status !== 'Resolved'
      ).length;

    const resolvedRisks =
      this.risks.filter(
        risk =>
          risk.status === 'Resolved'
      ).length;

    return of({
      totalRisks,
      criticalRisks,
      highRisks,
      openRisks,
      resolvedRisks
    });
  }

  createRisk(
    risk: Omit<Risk, 'id'>
  ): Observable<Risk> {

    const newRisk: Risk = {
      ...risk,
      id: this.getNextId()
    };

    this.risks.push(newRisk);

    this.saveRisks();

    return of(newRisk);
  }

  updateRisk(
    updatedRisk: Risk
  ): Observable<Risk> {

    const index =
      this.risks.findIndex(
        risk =>
          risk.id === updatedRisk.id
      );

    if (index === -1) {
      throw new Error(
        `Risk ${updatedRisk.id} not found.`
      );
    }

    this.risks[index] = {
      ...updatedRisk
    };

    this.saveRisks();

    return of(updatedRisk);
  }

  resolveRisk(
    id: number
  ): Observable<Risk | undefined> {

    const risk =
      this.risks.find(
        risk => risk.id === id
      );

    if (!risk) {
      return of(undefined);
    }

    risk.status = 'Resolved';
    risk.escalated = false;

    this.saveRisks();

    return of({
      ...risk
    });
  }

  toggleEscalation(
    id: number
  ): Observable<Risk | undefined> {

    const risk =
      this.risks.find(
        risk => risk.id === id
      );

    if (!risk) {
      return of(undefined);
    }

    risk.escalated =
      !risk.escalated;

    this.saveRisks();

    return of({
      ...risk
    });
  }

  deleteRisk(
    id: number
  ): Observable<boolean> {

    const index =
      this.risks.findIndex(
        risk => risk.id === id
      );

    if (index === -1) {
      return of(false);
    }

    this.risks.splice(
      index,
      1
    );

    this.saveRisks();

    return of(true);
  }

  resetRisks():
    Observable<Risk[]> {

    this.risks = [
      ...this.defaultRisks
    ];

    this.saveRisks();

    return of([
      ...this.risks
    ]);
  }

  private getNextId(): number {

    if (this.risks.length === 0) {
      return 1;
    }

    return Math.max(
      ...this.risks.map(
        risk => risk.id
      )
    ) + 1;
  }

}