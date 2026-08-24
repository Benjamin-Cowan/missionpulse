import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  Mission,
  MissionPriority,
  MissionStatus,
  MissionsService
} from '../../services/missions.service';

@Component({
  selector: 'app-missions',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './missions.html',
  styleUrl: './missions.css'
})
export class Missions implements OnInit {

  missions: Mission[] = [];

  filteredMissions: Mission[] = [];

  searchTerm = '';

  selectedStatus: MissionStatus | 'All' = 'All';

  selectedPriority: MissionPriority | 'All' = 'All';

  constructor(
    private missionsService: MissionsService
  ) {}

  ngOnInit(): void {
    this.loadMissions();
  }

  private loadMissions(): void {

    this.missionsService
      .getMissions()
      .subscribe({

        next: (missions) => {

          this.missions = missions;

          this.filteredMissions = missions;

        },

        error: (error) => {

          console.error(
            'Unable to load missions:',
            error
          );

        }

      });

  }

  applyFilters(): void {

    const search =
      this.searchTerm
        .trim()
        .toLowerCase();

    this.filteredMissions =
      this.missions.filter(mission => {

        const matchesSearch =
          !search ||
          mission.name.toLowerCase().includes(search) ||
          mission.code.toLowerCase().includes(search) ||
          mission.owner.toLowerCase().includes(search) ||
          mission.location.toLowerCase().includes(search);

        const matchesStatus =
          this.selectedStatus === 'All' ||
          mission.status === this.selectedStatus;

        const matchesPriority =
          this.selectedPriority === 'All' ||
          mission.priority === this.selectedPriority;

        return (
          matchesSearch &&
          matchesStatus &&
          matchesPriority
        );

      });

  }

  clearFilters(): void {

    this.searchTerm = '';

    this.selectedStatus = 'All';

    this.selectedPriority = 'All';

    this.filteredMissions =
      [...this.missions];

  }

  get activeCount(): number {

    return this.missions
      .filter(mission =>
        mission.status === 'Active'
      )
      .length;

  }

  get atRiskCount(): number {

    return this.missions
      .filter(mission =>
        mission.status === 'At Risk'
      )
      .length;

  }

  get completedCount(): number {

    return this.missions
      .filter(mission =>
        mission.status === 'Completed'
      )
      .length;

  }

}