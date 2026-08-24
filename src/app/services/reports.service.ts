import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export type ReportType =
  | 'Mission Performance'
  | 'Readiness'
  | 'Risk'
  | 'Resource'
  | 'Budget'
  | 'After Action';

export type ReportStatus =
  | 'Draft'
  | 'Ready'
  | 'Archived';

export interface Report {
  id: number;
  title: string;
  code: string;

  type: ReportType;
  status: ReportStatus;

  missionId: number | null;

  createdBy: string;
  createdDate: string;
  updatedDate: string;

  periodStart: string;
  periodEnd: string;

  summary: string;

  score: number | null;

  recommendations: string[];

  archived: boolean;
}

export interface ReportsSummary {
  totalReports: number;
  readyReports: number;
  draftReports: number;
  archivedReports: number;
  afterActionReports: number;
}

@Injectable({
  providedIn: 'root'
})
export class ReportsService {

  private readonly storageKey =
    'missionpulse_reports';

  private reports: Report[] = [];

  private readonly defaultReports: Report[] = [
    {
      id: 1,
      title: 'Operation Sentinel Readiness Review',
      code: 'RPT-001',

      type: 'Readiness',
      status: 'Ready',

      missionId: 1,

      createdBy: 'Sarah Mitchell',
      createdDate: '2026-08-10',
      updatedDate: '2026-08-20',

      periodStart: '2026-07-01',
      periodEnd: '2026-08-20',

      summary:
        'Operation Sentinel remains operationally ready with strong staffing and infrastructure coverage.',

      score: 92,

      recommendations: [
        'Continue weekly readiness reviews.',
        'Monitor budget utilization.',
        'Complete the upcoming security review.'
      ],

      archived: false
    },

    {
      id: 2,
      title: 'Project Horizon Risk Assessment',
      code: 'RPT-002',

      type: 'Risk',
      status: 'Ready',

      missionId: 2,

      createdBy: 'David Carter',
      createdDate: '2026-08-12',
      updatedDate: '2026-08-22',

      periodStart: '2026-07-15',
      periodEnd: '2026-08-22',

      summary:
        'Project Horizon is experiencing schedule and vendor-delivery risks that require continued monitoring.',

      score: 76,

      recommendations: [
        'Maintain alternate supplier options.',
        'Track communications upgrade delays.',
        'Review mission dependencies weekly.'
      ],

      archived: false
    },

    {
      id: 3,
      title: 'Mission Vanguard Resource Review',
      code: 'RPT-003',

      type: 'Resource',
      status: 'Draft',

      missionId: 3,

      createdBy: 'Amanda Brooks',
      createdDate: '2026-08-18',
      updatedDate: '2026-08-23',

      periodStart: '2026-08-01',
      periodEnd: '2026-08-23',

      summary:
        'Mission Vanguard has elevated staffing utilization and limited resource availability.',

      score: 61,

      recommendations: [
        'Reallocate available personnel.',
        'Reduce non-critical resource commitments.',
        'Escalate unresolved staffing shortages.'
      ],

      archived: false
    },

    {
      id: 4,
      title: 'Operation Shield Performance Report',
      code: 'RPT-004',

      type: 'Mission Performance',
      status: 'Ready',

      missionId: 4,

      createdBy: 'Michael Turner',
      createdDate: '2026-08-05',
      updatedDate: '2026-08-19',

      periodStart: '2026-06-01',
      periodEnd: '2026-08-19',

      summary:
        'Operation Shield continues to perform within target readiness and schedule thresholds.',

      score: 88,

      recommendations: [
        'Continue infrastructure milestone tracking.',
        'Prepare final mission assessment.',
        'Maintain current staffing levels.'
      ],

      archived: false
    },

    {
      id: 5,
      title: 'Mission Portfolio Budget Review',
      code: 'RPT-005',

      type: 'Budget',
      status: 'Ready',

      missionId: null,

      createdBy: 'Mission Operations Office',
      createdDate: '2026-08-01',
      updatedDate: '2026-08-21',

      periodStart: '2026-01-01',
      periodEnd: '2026-08-21',

      summary:
        'Portfolio spending remains within overall limits, with several missions approaching planned thresholds.',

      score: null,

      recommendations: [
        'Review high-utilization budgets.',
        'Rebalance underused allocations.',
        'Increase monthly variance reporting.'
      ],

      archived: false
    },

    {
      id: 6,
      title: 'Project Summit After Action Report',
      code: 'RPT-006',

      type: 'After Action',
      status: 'Ready',

      missionId: 8,

      createdBy: 'Robert Evans',
      createdDate: '2026-08-02',
      updatedDate: '2026-08-08',

      periodStart: '2026-01-10',
      periodEnd: '2026-07-31',

      summary:
        'Project Summit completed successfully and improved cross-team reporting and coordination.',

      score: 95,

      recommendations: [
        'Reuse the reporting framework in future missions.',
        'Standardize lessons-learned reviews.',
        'Expand shared performance dashboards.'
      ],

      archived: false
    },

    {
      id: 7,
      title: 'Legacy Q2 Mission Portfolio Review',
      code: 'RPT-007',

      type: 'Mission Performance',
      status: 'Archived',

      missionId: null,

      createdBy: 'Mission Operations Office',
      createdDate: '2026-06-30',
      updatedDate: '2026-07-05',

      periodStart: '2026-04-01',
      periodEnd: '2026-06-30',

      summary:
        'Quarterly portfolio review covering readiness, mission performance, risks, and resource utilization.',

      score: null,

      recommendations: [
        'Improve cross-mission resource planning.',
        'Increase risk escalation visibility.'
      ],

      archived: true
    }
  ];

  constructor() {
    this.loadReports();
  }

  private loadReports(): void {

    const storedReports =
      localStorage.getItem(this.storageKey);

    if (storedReports) {

      try {

        this.reports =
          JSON.parse(storedReports) as Report[];

        return;

      } catch (error) {

        console.error(
          'Unable to load reports:',
          error
        );

      }

    }

    this.reports = [
      ...this.defaultReports
    ];

    this.saveReports();
  }

  private saveReports(): void {

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.reports)
    );

  }

  getReports(): Observable<Report[]> {

    return of([
      ...this.reports
    ]);

  }

  getReportById(
    id: number
  ): Observable<Report | undefined> {

    const report =
      this.reports.find(
        report =>
          report.id === id
      );

    return of(report);
  }

  getReportsByMission(
    missionId: number
  ): Observable<Report[]> {

    return of(
      this.reports.filter(
        report =>
          report.missionId === missionId
      )
    );
  }

  getReportsByType(
    type: ReportType
  ): Observable<Report[]> {

    return of(
      this.reports.filter(
        report =>
          report.type === type
      )
    );
  }

  getReportsByStatus(
    status: ReportStatus
  ): Observable<Report[]> {

    return of(
      this.reports.filter(
        report =>
          report.status === status
      )
    );
  }

  searchReports(
    searchTerm: string
  ): Observable<Report[]> {

    const term =
      searchTerm
        .trim()
        .toLowerCase();

    if (!term) {

      return of([
        ...this.reports
      ]);

    }

    return of(
      this.reports.filter(report =>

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
          .includes(term)

      )
    );
  }

  getSummary():
    Observable<ReportsSummary> {

    const totalReports =
      this.reports.length;

    const readyReports =
      this.reports.filter(
        report =>
          report.status === 'Ready'
      ).length;

    const draftReports =
      this.reports.filter(
        report =>
          report.status === 'Draft'
      ).length;

    const archivedReports =
      this.reports.filter(
        report =>
          report.status === 'Archived'
      ).length;

    const afterActionReports =
      this.reports.filter(
        report =>
          report.type === 'After Action'
      ).length;

    return of({
      totalReports,
      readyReports,
      draftReports,
      archivedReports,
      afterActionReports
    });
  }

  createReport(
    report: Omit<Report, 'id'>
  ): Observable<Report> {

    const newReport: Report = {
      ...report,
      id: this.getNextId()
    };

    this.reports.push(
      newReport
    );

    this.saveReports();

    return of(newReport);
  }

  updateReport(
    updatedReport: Report
  ): Observable<Report> {

    const index =
      this.reports.findIndex(
        report =>
          report.id === updatedReport.id
      );

    if (index === -1) {

      throw new Error(
        `Report ${updatedReport.id} not found.`
      );

    }

    this.reports[index] = {
      ...updatedReport,
      updatedDate:
        new Date()
          .toISOString()
          .split('T')[0]
    };

    this.saveReports();

    return of(
      this.reports[index]
    );
  }

  markReady(
    id: number
  ): Observable<Report | undefined> {

    const report =
      this.reports.find(
        report =>
          report.id === id
      );

    if (!report) {
      return of(undefined);
    }

    report.status = 'Ready';

    report.archived = false;

    report.updatedDate =
      new Date()
        .toISOString()
        .split('T')[0];

    this.saveReports();

    return of({
      ...report
    });
  }

  archiveReport(
    id: number
  ): Observable<Report | undefined> {

    const report =
      this.reports.find(
        report =>
          report.id === id
      );

    if (!report) {
      return of(undefined);
    }

    report.status = 'Archived';

    report.archived = true;

    report.updatedDate =
      new Date()
        .toISOString()
        .split('T')[0];

    this.saveReports();

    return of({
      ...report
    });
  }

  deleteReport(
    id: number
  ): Observable<boolean> {

    const index =
      this.reports.findIndex(
        report =>
          report.id === id
      );

    if (index === -1) {
      return of(false);
    }

    this.reports.splice(
      index,
      1
    );

    this.saveReports();

    return of(true);
  }

  resetReports():
    Observable<Report[]> {

    this.reports = [
      ...this.defaultReports
    ];

    this.saveReports();

    return of([
      ...this.reports
    ]);
  }

  private getNextId(): number {

    if (this.reports.length === 0) {
      return 1;
    }

    return Math.max(
      ...this.reports.map(
        report => report.id
      )
    ) + 1;
  }

}