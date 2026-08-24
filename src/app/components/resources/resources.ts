import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  Resource,
  ResourceStatus,
  ResourceSummary,
  ResourceType,
  ResourcesService
} from '../../services/resources.service';

import {
  Mission,
  MissionsService
} from '../../services/missions.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-resources',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './resources.html',
  styleUrl: './resources.css'
})
export class Resources implements OnInit {

  resources: Resource[] = [];
  filteredResources: Resource[] = [];

  missions: Mission[] = [];

  summary?: ResourceSummary;

  searchTerm = '';

  selectedType: ResourceType | 'All' = 'All';

  selectedStatus: ResourceStatus | 'All' = 'All';

  constructor(
    private resourcesService: ResourcesService,
    private missionsService: MissionsService
  ) {}

  ngOnInit(): void {
    this.loadMissions();
    this.loadResources();
    this.loadSummary();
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

  private loadResources(): void {

    this.resourcesService
      .getResources()
      .subscribe({
        next: (resources) => {

          this.resources = resources;

          this.filteredResources = [
            ...resources
          ];

        },

        error: (error) => {
          console.error(
            'Unable to load resources:',
            error
          );
        }
      });

  }

  private loadSummary(): void {

    this.resourcesService
      .getSummary()
      .subscribe({
        next: (summary) => {
          this.summary = summary;
        },

        error: (error) => {
          console.error(
            'Unable to load resource summary:',
            error
          );
        }
      });

  }

  getMissionName(
    missionId: number | null
  ): string {

    if (missionId === null) {
      return 'Unassigned';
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
      return '';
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

    this.filteredResources =
      this.resources.filter(resource => {

        const missionName =
          this.getMissionName(
            resource.missionId
          ).toLowerCase();

        const missionCode =
          this.getMissionCode(
            resource.missionId
          ).toLowerCase();

        const matchesSearch =
          !term ||

          resource.name
            .toLowerCase()
            .includes(term) ||

          resource.code
            .toLowerCase()
            .includes(term) ||

          resource.role
            .toLowerCase()
            .includes(term) ||

          resource.location
            .toLowerCase()
            .includes(term) ||

          missionName.includes(term) ||

          missionCode.includes(term);

        const matchesType =
          this.selectedType === 'All' ||
          resource.type === this.selectedType;

        const matchesStatus =
          this.selectedStatus === 'All' ||
          resource.status === this.selectedStatus;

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

    this.filteredResources = [
      ...this.resources
    ];

  }
getUtilization(
  resource: Resource
): number {

  if (resource.capacity <= 0) {
    return 0;
  }

  return Math.min(
    100,
    Math.round(
      (
        resource.allocated /
        resource.capacity
      ) * 100
    )
  );
}

getUtilizationClass(
  resource: Resource
): string {

  const utilization =
    this.getUtilization(resource);

  if (utilization >= 90) {
    return 'danger';
  }

  if (utilization >= 75) {
    return 'warning';
  }

  return 'good';
}

}