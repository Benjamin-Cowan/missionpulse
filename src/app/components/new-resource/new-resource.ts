import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  Router,
  RouterLink
} from '@angular/router';

import {
  Resource,
  ResourcesService
} from '../../services/resources.service';

import {
  Mission,
  MissionsService
} from '../../services/missions.service';

@Component({
  selector: 'app-new-resource',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './new-resource.html',
  styleUrl: './new-resource.css'
})
export class NewResourceComponent implements OnInit {

  missions: Mission[] = [];

  isSubmitting = false;

  resource: Omit<Resource, 'id'> = {
    name: '',
    code: '',
    type: 'Personnel',
    status: 'Available',

    missionId: null,

    role: '',

    capacity: 0,
    allocated: 0,

    location: '',

    cost: 0,

    lastUpdated:
      new Date()
        .toISOString()
        .split('T')[0]
  };

  constructor(
    private resourcesService: ResourcesService,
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
        },

        error: error => {
          console.error(
            'Unable to load missions:',
            error
          );
        }
      });

  }

  get utilization(): number {

    if (this.resource.capacity <= 0) {
      return 0;
    }

    return Math.min(
      100,
      Math.round(
        (
          this.resource.allocated /
          this.resource.capacity
        ) * 100
      )
    );

  }

  get availableCapacity(): number {

    return Math.max(
      0,
      this.resource.capacity -
      this.resource.allocated
    );

  }

  onMissionChange(): void {

    if (
      this.resource.missionId === null
    ) {

      this.resource.status =
        'Available';

      return;
    }

    this.resource.status =
      this.utilization >= 90
        ? 'Limited'
        : 'Assigned';

  }

  createResource(): void {

    if (!this.isValid()) {
      return;
    }

    if (
      this.resource.allocated >
      this.resource.capacity
    ) {
      return;
    }

    this.isSubmitting = true;

    /*
     * Keep status synchronized
     * with the assignment.
     */
    if (
      this.resource.missionId === null
    ) {

      this.resource.status =
        'Available';

    } else if (
      this.utilization >= 90
    ) {

      this.resource.status =
        'Limited';

    } else {

      this.resource.status =
        'Assigned';

    }

    this.resource.lastUpdated =
      new Date()
        .toISOString()
        .split('T')[0];

    this.resourcesService
      .createResource(
        this.resource
      )
      .subscribe({
        next: () => {

          this.isSubmitting = false;

          this.router.navigate([
            '/resources'
          ]);

        },

        error: error => {

          console.error(
            'Unable to create resource:',
            error
          );

          this.isSubmitting = false;

        }
      });

  }

  private isValid(): boolean {

    return !!(
      this.resource.name.trim() &&
      this.resource.code.trim() &&
      this.resource.role.trim() &&
      this.resource.location.trim() &&
      this.resource.capacity > 0 &&
      this.resource.allocated >= 0
    );

  }

}