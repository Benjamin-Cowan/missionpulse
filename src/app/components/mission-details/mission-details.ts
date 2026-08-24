import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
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
  selector: 'app-mission-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './mission-details.html',
  styleUrl: './mission-details.css'
})
export class MissionDetailsComponent implements OnInit {

  mission?: Mission;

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

          this.mission = mission;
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

}