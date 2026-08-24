import { Injectable } from '@angular/core';
import {
  combineLatest,
  map,
  Observable
} from 'rxjs';

import {
  Mission,
  MissionsService
} from './missions.service';

import {
  RisksService
} from './risks.service';

import {
  TeamService
} from './team.service';

import {
  TimelineService
} from './timeline.service';

export interface DashboardSummary {
  activeMissions: number;
  readinessScore: number;
  criticalRisks: number;
  staffingCoverage: number;
}

export interface MissionReadiness {
  missionName: string;
  readiness: number;
  status: 'Ready' | 'At Risk' | 'Critical';
}

export interface RiskItem {
  id: number;
  title: string;
  mission: string;
  severity: 'Critical';
}

export interface Milestone {
  id: number;
  title: string;
  mission: string;
  dueDate: string;
  status: 'Upcoming' | 'Due Soon';
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(
    private missionsService: MissionsService,
    private risksService: RisksService,
    private teamService: TeamService,
    private timelineService: TimelineService
  ) {}


  /*
   * DASHBOARD SUMMARY CARDS
   */
  getSummary(): Observable<DashboardSummary> {

    return combineLatest([
      this.missionsService.getMissions(),
      this.risksService.getRisks(),
      this.teamService.getMembers()
    ]).pipe(

      map(([missions, risks, members]) => {

        /*
         * ACTIVE MISSIONS
         */
        const activeMissions =
          missions.filter(
            mission =>
              mission.status === 'Active'
          );


        /*
         * OVERALL READINESS
         *
         * Average readiness score
         * across active missions only.
         */
        const readinessScore =
          activeMissions.length === 0
            ? 0
            : Math.round(
                activeMissions.reduce(
                  (total, mission) =>
                    total + mission.readiness,
                  0
                ) / activeMissions.length
              );


        /*
         * CRITICAL RISKS
         *
         * Only unresolved risks with
         * Critical impact.
         */
        const criticalRisks =
          risks.filter(
            risk =>
              risk.impact === 'Critical' &&
              risk.status !== 'Resolved'
          ).length;


        /*
         * STAFFING COVERAGE
         *
         * Exclude unavailable people.
         */
        const operationalMembers =
          members.filter(
            member =>
              member.status !== 'Unavailable'
          );

        /*
         * Count operational people
         * assigned to at least one mission.
         */
        const staffedMembers =
          operationalMembers.filter(
            member =>
              member.missionIds.length > 0
          );

        const staffingCoverage =
          operationalMembers.length === 0
            ? 0
            : Math.round(
                (
                  staffedMembers.length /
                  operationalMembers.length
                ) * 100
              );


        return {
          activeMissions:
            activeMissions.length,

          readinessScore,

          criticalRisks,

          staffingCoverage
        };

      })

    );
  }


  /*
   * MISSION READINESS
   *
   * This is also what the
   * Readiness Overview should use.
   *
   * Only actual Active missions
   * appear in this list.
   */
  getMissionReadiness():
    Observable<MissionReadiness[]> {

    return this.missionsService
      .getMissions()
      .pipe(

        map(missions =>

          missions

            .filter(
              mission =>
                mission.status === 'Active'
            )

            .map(mission => ({

              missionName:
                mission.name,

              readiness:
                mission.readiness,

              status:
                this.getReadinessStatus(
                  mission
                )

            }))

        )

      );
  }


  /*
   * CRITICAL RISKS
   *
   * Uses the same RisksService
   * as the Risks route.
   */
  getCriticalRisks():
    Observable<RiskItem[]> {

    return combineLatest([
      this.risksService.getRisks(),
      this.missionsService.getMissions()
    ]).pipe(

      map(([risks, missions]) =>

        risks

          .filter(
            risk =>
              risk.impact === 'Critical' &&
              risk.status !== 'Resolved'
          )

          .map(risk => ({

            id:
              risk.id,

            title:
              risk.title,

            mission:
              this.getMissionName(
                risk.missionId,
                missions
              ),

            severity:
              'Critical' as const

          }))

      )

    );
  }


  /*
   * UPCOMING MILESTONES
   *
   * Uses TimelineService.
   *
   * Only Upcoming and Due Soon
   * events are shown.
   */
  getUpcomingMilestones():
    Observable<Milestone[]> {

    return combineLatest([
      this.timelineService.getEvents(),
      this.missionsService.getMissions()
    ]).pipe(

      map(([events, missions]) =>

        events

          .filter(
            event =>
              event.status === 'Upcoming' ||
              event.status === 'Due Soon'
          )

          .sort(
            (a, b) =>
              new Date(
                a.startDate
              ).getTime() -
              new Date(
                b.startDate
              ).getTime()
          )

          .slice(0, 5)

          .map(event => ({

            id:
              event.id,

            title:
              event.title,

            mission:
              this.getMissionName(
                event.missionId,
                missions
              ),

            dueDate:
              event.startDate,

            status:
              event.status as
                'Upcoming' |
                'Due Soon'

          }))

      )

    );
  }


  /*
   * LOOK UP MISSION NAME
   */
  private getMissionName(
    missionId: number,
    missions: Mission[]
  ): string {

    const mission =
      missions.find(
        mission =>
          mission.id === missionId
      );

    return mission
      ? mission.name
      : 'Unknown Mission';
  }


  /*
   * CONVERT READINESS SCORE
   * TO DASHBOARD STATUS
   */
  private getReadinessStatus(
    mission: Mission
  ): 'Ready' | 'At Risk' | 'Critical' {

    if (mission.readiness >= 80) {
      return 'Ready';
    }

    if (mission.readiness >= 60) {
      return 'At Risk';
    }

    return 'Critical';
  }

}