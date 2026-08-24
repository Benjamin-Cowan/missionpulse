import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  TeamMember,
  TeamRole,
  TeamStatus,
  TeamService
} from '../../services/team.service';

import {
  Mission,
  MissionsService
} from '../../services/missions.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './team.html',
  styleUrl: './team.css'
})
export class Team implements OnInit {

  members: TeamMember[] = [];
  filteredMembers: TeamMember[] = [];

  missions: Mission[] = [];

  searchTerm = '';

  selectedRole: TeamRole | 'All' = 'All';

  selectedStatus: TeamStatus | 'All' = 'All';

  constructor(
    private teamService: TeamService,
    private missionsService: MissionsService
  ) {}

  ngOnInit(): void {
    this.loadMissions();
    this.loadMembers();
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

  private loadMembers(): void {

    this.teamService
      .getMembers()
      .subscribe({
        next: (members) => {
          this.members = members;
          this.filteredMembers = [...members];
        },
        error: (error) => {
          console.error(
            'Unable to load team members:',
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

    this.filteredMembers =
      this.members.filter(member => {

        const missionNames =
          member.missionIds
            .map(id =>
              this.getMissionName(id)
                .toLowerCase()
            );

        const matchesSearch =
          !term ||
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
          member.skills.some(
            skill =>
              skill
                .toLowerCase()
                .includes(term)
          ) ||
          missionNames.some(
            mission =>
              mission.includes(term)
          );

        const matchesRole =
          this.selectedRole === 'All' ||
          member.role === this.selectedRole;

        const matchesStatus =
          this.selectedStatus === 'All' ||
          member.status === this.selectedStatus;

        return (
          matchesSearch &&
          matchesRole &&
          matchesStatus
        );
      });

  }

  clearFilters(): void {

    this.searchTerm = '';
    this.selectedRole = 'All';
    this.selectedStatus = 'All';

    this.filteredMembers = [
      ...this.members
    ];

  }

  get totalMembers(): number {
    return this.members.length;
  }

  get availableMembers(): number {

    return this.members.filter(
      member =>
        member.status === 'Available'
    ).length;

  }

  get assignedMembers(): number {

    return this.members.filter(
      member =>
        member.status === 'Assigned'
    ).length;

  }

  get atCapacityMembers(): number {

    return this.members.filter(
      member =>
        member.status === 'At Capacity'
    ).length;

  }

  get averageUtilization(): number {

    if (this.members.length === 0) {
      return 0;
    }

    return Math.round(
      this.members.reduce(
        (total, member) =>
          total + member.utilization,
        0
      ) / this.members.length
    );

  }

  getUtilizationClass(
    utilization: number
  ): string {

    if (utilization >= 95) {
      return 'danger';
    }

    if (utilization >= 80) {
      return 'warning';
    }

    return 'good';
  }
  getInitials(name: string): string {
  return name
    .split(' ')
    .map(part => part.charAt(0))
    .join('')
    .toUpperCase();
}
}