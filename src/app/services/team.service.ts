import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export type TeamRole =
  | 'Mission Lead'
  | 'Operations'
  | 'Engineering'
  | 'Security'
  | 'Analyst'
  | 'Program Manager';

export type TeamStatus =
  | 'Available'
  | 'Assigned'
  | 'At Capacity'
  | 'Unavailable';

export interface TeamMember {
  id: number;

  name: string;
  employeeId: string;

  email: string;
  phone: string;

  role: TeamRole;
  status: TeamStatus;

  missionIds: number[];

  location: string;

  utilization: number;
  capacity: number;

  skills: string[];

  lastUpdated: string;
}

export interface TeamSummary {
  totalMembers: number;
  availableMembers: number;
  assignedMembers: number;
  atCapacityMembers: number;
  averageUtilization: number;
}

@Injectable({
  providedIn: 'root'
})
export class TeamService {

  private readonly storageKey =
    'missionpulse_team';

  private members: TeamMember[] = [];

  private readonly defaultMembers: TeamMember[] = [

    {
      id: 1,
      name: 'Sarah Mitchell',
      employeeId: 'EMP-001',
      email: 'sarah.mitchell@missionpulse.com',
      phone: '(202) 555-0101',
      role: 'Mission Lead',
      status: 'Assigned',
      missionIds: [1],
      location: 'Washington, DC',
      utilization: 88,
      capacity: 100,
      skills: [
        'Mission Planning',
        'Leadership',
        'Risk Management'
      ],
      lastUpdated: '2026-08-22'
    },

    {
      id: 2,
      name: 'David Carter',
      employeeId: 'EMP-002',
      email: 'david.carter@missionpulse.com',
      phone: '(703) 555-0102',
      role: 'Program Manager',
      status: 'Assigned',
      missionIds: [2],
      location: 'Arlington, VA',
      utilization: 82,
      capacity: 100,
      skills: [
        'Program Management',
        'Scheduling',
        'Vendor Coordination'
      ],
      lastUpdated: '2026-08-21'
    },

    {
      id: 3,
      name: 'Amanda Brooks',
      employeeId: 'EMP-003',
      email: 'amanda.brooks@missionpulse.com',
      phone: '(571) 555-0103',
      role: 'Mission Lead',
      status: 'At Capacity',
      missionIds: [3],
      location: 'Reston, VA',
      utilization: 98,
      capacity: 100,
      skills: [
        'Operational Readiness',
        'Staffing',
        'Mission Execution'
      ],
      lastUpdated: '2026-08-23'
    },

    {
      id: 4,
      name: 'Michael Turner',
      employeeId: 'EMP-004',
      email: 'michael.turner@missionpulse.com',
      phone: '(703) 555-0104',
      role: 'Engineering',
      status: 'Assigned',
      missionIds: [4],
      location: 'Fairfax, VA',
      utilization: 76,
      capacity: 100,
      skills: [
        'Systems Engineering',
        'Infrastructure',
        'Architecture'
      ],
      lastUpdated: '2026-08-20'
    },

    {
      id: 5,
      name: 'Rachel Adams',
      employeeId: 'EMP-005',
      email: 'rachel.adams@missionpulse.com',
      phone: '(703) 555-0105',
      role: 'Analyst',
      status: 'Available',
      missionIds: [],
      location: 'Alexandria, VA',
      utilization: 35,
      capacity: 100,
      skills: [
        'Data Analysis',
        'Reporting',
        'Resource Planning'
      ],
      lastUpdated: '2026-08-22'
    },

    {
      id: 6,
      name: 'James Wilson',
      employeeId: 'EMP-006',
      email: 'james.wilson@missionpulse.com',
      phone: '(202) 555-0106',
      role: 'Engineering',
      status: 'Assigned',
      missionIds: [3, 6],
      location: 'Washington, DC',
      utilization: 90,
      capacity: 100,
      skills: [
        'Integration',
        'Cloud Systems',
        'Technical Assessment'
      ],
      lastUpdated: '2026-08-23'
    },

    {
      id: 7,
      name: 'Nicole Harris',
      employeeId: 'EMP-007',
      email: 'nicole.harris@missionpulse.com',
      phone: '(703) 555-0107',
      role: 'Security',
      status: 'Assigned',
      missionIds: [7],
      location: 'Arlington, VA',
      utilization: 84,
      capacity: 100,
      skills: [
        'Cybersecurity',
        'Security Controls',
        'Risk Assessment'
      ],
      lastUpdated: '2026-08-22'
    },

    {
      id: 8,
      name: 'Robert Evans',
      employeeId: 'EMP-008',
      email: 'robert.evans@missionpulse.com',
      phone: '(571) 555-0108',
      role: 'Program Manager',
      status: 'Available',
      missionIds: [],
      location: 'Reston, VA',
      utilization: 42,
      capacity: 100,
      skills: [
        'Program Closeout',
        'Performance Reporting',
        'Stakeholder Management'
      ],
      lastUpdated: '2026-08-19'
    },

    {
      id: 9,
      name: 'Maya Thompson',
      employeeId: 'EMP-009',
      email: 'maya.thompson@missionpulse.com',
      phone: '(703) 555-0109',
      role: 'Operations',
      status: 'Assigned',
      missionIds: [1, 4],
      location: 'Washington, DC',
      utilization: 86,
      capacity: 100,
      skills: [
        'Operations',
        'Logistics',
        'Resource Coordination'
      ],
      lastUpdated: '2026-08-21'
    },

    {
      id: 10,
      name: 'Daniel Reed',
      employeeId: 'EMP-010',
      email: 'daniel.reed@missionpulse.com',
      phone: '(703) 555-0110',
      role: 'Analyst',
      status: 'Unavailable',
      missionIds: [],
      location: 'Fairfax, VA',
      utilization: 0,
      capacity: 100,
      skills: [
        'Business Intelligence',
        'Metrics',
        'Data Visualization'
      ],
      lastUpdated: '2026-08-18'
    }

  ];

  constructor() {
    this.loadMembers();
  }

  private loadMembers(): void {

    const storedMembers =
      localStorage.getItem(this.storageKey);

    if (storedMembers) {

      try {

        this.members =
          JSON.parse(
            storedMembers
          ) as TeamMember[];

        return;

      } catch (error) {

        console.error(
          'Unable to load team members:',
          error
        );

      }

    }

    this.members = [
      ...this.defaultMembers
    ];

    this.saveMembers();
  }

  private saveMembers(): void {

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.members)
    );

  }

  getMembers(): Observable<TeamMember[]> {

    return of([
      ...this.members
    ]);

  }

  getMemberById(
    id: number
  ): Observable<TeamMember | undefined> {

    const member =
      this.members.find(
        member =>
          member.id === id
      );

    return of(member);
  }

  getMembersByMission(
    missionId: number
  ): Observable<TeamMember[]> {

    return of(
      this.members.filter(
        member =>
          member.missionIds.includes(
            missionId
          )
      )
    );
  }

  getMembersByRole(
    role: TeamRole
  ): Observable<TeamMember[]> {

    return of(
      this.members.filter(
        member =>
          member.role === role
      )
    );
  }

  getMembersByStatus(
    status: TeamStatus
  ): Observable<TeamMember[]> {

    return of(
      this.members.filter(
        member =>
          member.status === status
      )
    );
  }

  searchMembers(
    searchTerm: string
  ): Observable<TeamMember[]> {

    const term =
      searchTerm
        .trim()
        .toLowerCase();

    if (!term) {
      return of([
        ...this.members
      ]);
    }

    return of(
      this.members.filter(member =>

        member.name
          .toLowerCase()
          .includes(term) ||

        member.employeeId
          .toLowerCase()
          .includes(term) ||

        member.email
          .toLowerCase()
          .includes(term) ||

        member.location
          .toLowerCase()
          .includes(term) ||

        member.role
          .toLowerCase()
          .includes(term) ||

        member.skills
          .some(
            skill =>
              skill
                .toLowerCase()
                .includes(term)
          )

      )
    );
  }

  getSummary():
    Observable<TeamSummary> {

    const totalMembers =
      this.members.length;

    const availableMembers =
      this.members.filter(
        member =>
          member.status === 'Available'
      ).length;

    const assignedMembers =
      this.members.filter(
        member =>
          member.status === 'Assigned'
      ).length;

    const atCapacityMembers =
      this.members.filter(
        member =>
          member.status === 'At Capacity'
      ).length;

    const averageUtilization =
      totalMembers === 0
        ? 0
        : Math.round(
            this.members.reduce(
              (total, member) =>
                total + member.utilization,
              0
            ) / totalMembers
          );

    return of({
      totalMembers,
      availableMembers,
      assignedMembers,
      atCapacityMembers,
      averageUtilization
    });
  }

  createMember(
    member: Omit<TeamMember, 'id'>
  ): Observable<TeamMember> {

    const newMember: TeamMember = {
      ...member,
      id: this.getNextId()
    };

    this.members.push(
      newMember
    );

    this.saveMembers();

    return of(newMember);
  }

  updateMember(
    updatedMember: TeamMember
  ): Observable<TeamMember> {

    const index =
      this.members.findIndex(
        member =>
          member.id ===
          updatedMember.id
      );

    if (index === -1) {

      throw new Error(
        `Team member ${updatedMember.id} not found.`
      );

    }

    this.members[index] = {
      ...updatedMember,
      lastUpdated:
        new Date()
          .toISOString()
          .split('T')[0]
    };

    this.saveMembers();

    return of(
      this.members[index]
    );
  }

  assignToMission(
    memberId: number,
    missionId: number
  ): Observable<TeamMember | undefined> {

    const member =
      this.members.find(
        member =>
          member.id === memberId
      );

    if (!member) {
      return of(undefined);
    }

    if (
      !member.missionIds.includes(
        missionId
      )
    ) {
      member.missionIds.push(
        missionId
      );
    }

    member.status =
      member.utilization >= 95
        ? 'At Capacity'
        : 'Assigned';

    member.lastUpdated =
      new Date()
        .toISOString()
        .split('T')[0];

    this.saveMembers();

    return of({
      ...member
    });
  }

  removeFromMission(
    memberId: number,
    missionId: number
  ): Observable<TeamMember | undefined> {

    const member =
      this.members.find(
        member =>
          member.id === memberId
      );

    if (!member) {
      return of(undefined);
    }

    member.missionIds =
      member.missionIds.filter(
        id =>
          id !== missionId
      );

    if (
      member.missionIds.length === 0
    ) {
      member.status = 'Available';
    }

    member.lastUpdated =
      new Date()
        .toISOString()
        .split('T')[0];

    this.saveMembers();

    return of({
      ...member
    });
  }

  deleteMember(
    id: number
  ): Observable<boolean> {

    const index =
      this.members.findIndex(
        member =>
          member.id === id
      );

    if (index === -1) {
      return of(false);
    }

    this.members.splice(
      index,
      1
    );

    this.saveMembers();

    return of(true);
  }

  resetMembers():
    Observable<TeamMember[]> {

    this.members = [
      ...this.defaultMembers
    ];

    this.saveMembers();

    return of([
      ...this.members
    ]);
  }

  private getNextId(): number {

    if (
      this.members.length === 0
    ) {
      return 1;
    }

    return Math.max(
      ...this.members.map(
        member =>
          member.id
      )
    ) + 1;
  }

}