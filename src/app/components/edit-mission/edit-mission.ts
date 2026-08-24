import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import {
  Mission,
  MissionsService
} from '../../services/missions.service';

@Component({
  selector: 'app-edit-mission',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './edit-mission.html',
  styleUrl: './edit-mission.css'
})
export class EditMissionComponent implements OnInit {

  mission?: Mission;

  isSubmitting = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private missionsService: MissionsService
  ) {}

  ngOnInit(): void {

    const id =
      Number(
        this.route.snapshot.paramMap.get('id')
      );

    this.missionsService
      .getMissionById(id)
      .subscribe({
        next: (mission) => {

          if (!mission) {
            this.router.navigate(['/missions']);
            return;
          }

          this.mission = {
            ...mission
          };

        },

        error: (error) => {
          console.error(
            'Unable to load mission:',
            error
          );

          this.router.navigate(['/missions']);
        }
      });

  }

  updateMission(): void {

    if (!this.mission) {
      return;
    }

    this.isSubmitting = true;

    this.missionsService
      .updateMission(this.mission)
      .subscribe({
        next: () => {

          this.isSubmitting = false;

          this.router.navigate([
            '/missions'
          ]);

        },

        error: (error) => {

          console.error(
            'Unable to update mission:',
            error
          );

          this.isSubmitting = false;

        }
      });

  }

}