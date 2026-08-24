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
  TimelineEvent,
  TimelineService
} from '../../services/timeline.service';

import {
  Mission,
  MissionsService
} from '../../services/missions.service';

@Component({
  selector: 'app-new-event',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './new-event.html',
  styleUrl: './new-event.css'
})
export class NewEventComponent implements OnInit {

  missions: Mission[] = [];

  isSubmitting = false;

  event: Omit<TimelineEvent, 'id'> = {
    title: '',
    code: '',
    description: '',

    missionId: 0,

    type: 'Milestone',
    status: 'Upcoming',
    priority: 'Medium',

    startDate: '',
    endDate: '',

    owner: '',
    location: '',

    completed: false
  };

  constructor(
    private timelineService: TimelineService,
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
        next: (missions) => {

          this.missions = missions;

          if (
            missions.length > 0 &&
            this.event.missionId === 0
          ) {
            this.event.missionId =
              missions[0].id;
          }

        },

        error: (error) => {

          console.error(
            'Unable to load missions:',
            error
          );

        }
      });

  }

  createEvent(): void {

    if (!this.isValid()) {
      return;
    }

    this.event.completed =
      this.event.status === 'Completed';

    this.isSubmitting = true;

    this.timelineService
      .createEvent(this.event)
      .subscribe({
        next: () => {

          this.isSubmitting = false;

          this.router.navigate([
            '/timeline'
          ]);

        },

        error: (error) => {

          console.error(
            'Unable to create timeline event:',
            error
          );

          this.isSubmitting = false;

        }
      });

  }

  onStatusChange(): void {

    this.event.completed =
      this.event.status === 'Completed';

  }

  private isValid(): boolean {

    return !!(
      this.event.title.trim() &&
      this.event.code.trim() &&
      this.event.missionId &&
      this.event.owner.trim() &&
      this.event.location.trim() &&
      this.event.startDate &&
      this.event.endDate
    );

  }

}