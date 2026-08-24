import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  TimelineEvent,
  TimelineEventStatus,
  TimelineEventType,
  TimelineService
} from '../../services/timeline.service';

import {
  Mission,
  MissionsService
} from '../../services/missions.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './timeline.html',
  styleUrl: './timeline.css'
})
export class Timeline implements OnInit {

  events: TimelineEvent[] = [];
  filteredEvents: TimelineEvent[] = [];

  missions: Mission[] = [];

  searchTerm = '';

  selectedStatus: TimelineEventStatus | 'All' = 'All';

  selectedType: TimelineEventType | 'All' = 'All';

  constructor(
    private timelineService: TimelineService,
    private missionsService: MissionsService
  ) {}

  ngOnInit(): void {
    this.loadMissions();
    this.loadEvents();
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

  private loadEvents(): void {

    this.timelineService
      .getEvents()
      .subscribe({
        next: (events) => {

          this.events = events
            .sort(
              (a, b) =>
                new Date(a.startDate).getTime() -
                new Date(b.startDate).getTime()
            );

          this.filteredEvents = [
            ...this.events
          ];

        },
        error: (error) => {
          console.error(
            'Unable to load timeline events:',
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

    this.filteredEvents =
      this.events.filter(event => {

        const missionName =
          this.getMissionName(
            event.missionId
          ).toLowerCase();

        const matchesSearch =
          !term ||
          event.title
            .toLowerCase()
            .includes(term) ||
          event.code
            .toLowerCase()
            .includes(term) ||
          event.owner
            .toLowerCase()
            .includes(term) ||
          event.location
            .toLowerCase()
            .includes(term) ||
          missionName.includes(term);

        const matchesStatus =
          this.selectedStatus === 'All' ||
          event.status === this.selectedStatus;

        const matchesType =
          this.selectedType === 'All' ||
          event.type === this.selectedType;

        return (
          matchesSearch &&
          matchesStatus &&
          matchesType
        );

      });

  }

  clearFilters(): void {

    this.searchTerm = '';

    this.selectedStatus = 'All';

    this.selectedType = 'All';

    this.filteredEvents = [
      ...this.events
    ];

  }

  completeEvent(
    id: number
  ): void {

    this.timelineService
      .completeEvent(id)
      .subscribe({
        next: () => {
          this.loadEvents();
        }
      });

  }

  delayEvent(
    id: number
  ): void {

    this.timelineService
      .delayEvent(id)
      .subscribe({
        next: () => {
          this.loadEvents();
        }
      });

  }

  get totalEvents(): number {
    return this.events.length;
  }

  get upcomingEvents(): number {

    return this.events.filter(
      event =>
        event.status === 'Upcoming'
    ).length;

  }

  get dueSoonEvents(): number {

    return this.events.filter(
      event =>
        event.status === 'Due Soon'
    ).length;

  }

  get delayedEvents(): number {

    return this.events.filter(
      event =>
        event.status === 'Delayed'
    ).length;

  }

  get completedEvents(): number {

    return this.events.filter(
      event =>
        event.status === 'Completed'
    ).length;

  }

}