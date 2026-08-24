import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import {
  Mission,
  MissionsService
} from '../../services/missions.service';

@Component({
  selector: 'app-new-mission',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './new-mission.html',
  styleUrl: './new-mission.css'
})
export class NewMissionComponent {

  mission: Omit<Mission, 'id'> = {
    name: '',
    code: '',
    description: '',
    status: 'Planning',
    priority: 'Medium',
    readiness: 0,
    owner: '',
    startDate: '',
    endDate: '',
    teamSize: 0,
    budget: 0,
    location: ''
  };

  isSubmitting = false;

  constructor(
    private missionsService: MissionsService,
    private router: Router
  ) {}

  createMission(): void {

    if (!this.isValid()) {
      return;
    }

    this.isSubmitting = true;

    this.missionsService
      .createMission(this.mission)
      .subscribe({
        next: () => {

          this.isSubmitting = false;

          this.router.navigate([
            '/missions'
          ]);

        },

        error: (error) => {

          console.error(
            'Unable to create mission:',
            error
          );

          this.isSubmitting = false;

        }
      });

  }

  private isValid(): boolean {

    return !!(
      this.mission.name.trim() &&
      this.mission.code.trim() &&
      this.mission.owner.trim() &&
      this.mission.location.trim() &&
      this.mission.startDate &&
      this.mission.endDate
    );

  }

}