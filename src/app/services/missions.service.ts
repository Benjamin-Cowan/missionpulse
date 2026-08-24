import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export type MissionStatus =
  | 'Planning'
  | 'Active'
  | 'At Risk'
  | 'Completed';

export type MissionPriority =
  | 'Low'
  | 'Medium'
  | 'High'
  | 'Critical';

export interface Mission {
  id: number;
  name: string;
  code: string;
  description: string;

  status: MissionStatus;
  priority: MissionPriority;

  readiness: number;

  owner: string;

  startDate: string;
  endDate: string;

  teamSize: number;
  budget: number;

  location: string;
}

@Injectable({
  providedIn: 'root'
})
export class MissionsService {

  private readonly storageKey = 'missionpulse_missions';

  private missions: Mission[] = [];

  constructor() {
    this.loadMissions();
  }

  /*
   * Initial portfolio data.
   *
   * This data is only used when localStorage
   * does not already contain missions.
   */
  private readonly defaultMissions: Mission[] = [
    {
      id: 1,
      name: 'Operation Sentinel',
      code: 'MSN-001',
      description:
        'Improve infrastructure monitoring and operational readiness across critical systems.',
      status: 'Active',
      priority: 'High',
      readiness: 92,
      owner: 'Sarah Mitchell',
      startDate: '2026-06-01',
      endDate: '2026-10-15',
      teamSize: 12,
      budget: 850000,
      location: 'Washington, DC'
    },
    {
      id: 2,
      name: 'Project Horizon',
      code: 'MSN-002',
      description:
        'Modernize mission planning systems and improve coordination between operational teams.',
      status: 'At Risk',
      priority: 'High',
      readiness: 76,
      owner: 'David Carter',
      startDate: '2026-05-15',
      endDate: '2026-11-30',
      teamSize: 9,
      budget: 620000,
      location: 'Arlington, VA'
    },
    {
      id: 3,
      name: 'Mission Vanguard',
      code: 'MSN-003',
      description:
        'Deploy a new operational capability supporting rapid mission response and resource coordination.',
      status: 'At Risk',
      priority: 'Critical',
      readiness: 61,
      owner: 'Amanda Brooks',
      startDate: '2026-07-01',
      endDate: '2026-12-20',
      teamSize: 15,
      budget: 1250000,
      location: 'Reston, VA'
    },
    {
      id: 4,
      name: 'Operation Shield',
      code: 'MSN-004',
      description:
        'Strengthen system resilience and improve organizational readiness for critical operations.',
      status: 'Active',
      priority: 'Medium',
      readiness: 88,
      owner: 'Michael Turner',
      startDate: '2026-04-10',
      endDate: '2026-09-30',
      teamSize: 8,
      budget: 540000,
      location: 'Fairfax, VA'
    },
    {
      id: 5,
      name: 'Project Atlas',
      code: 'MSN-005',
      description:
        'Develop centralized resource visibility and mission capacity planning capabilities.',
      status: 'Planning',
      priority: 'Medium',
      readiness: 45,
      owner: 'Rachel Adams',
      startDate: '2026-09-01',
      endDate: '2027-02-28',
      teamSize: 6,
      budget: 430000,
      location: 'Alexandria, VA'
    },
    {
      id: 6,
      name: 'Operation Pathfinder',
      code: 'MSN-006',
      description:
        'Evaluate emerging technologies for improving operational planning and decision support.',
      status: 'Planning',
      priority: 'Low',
      readiness: 35,
      owner: 'James Wilson',
      startDate: '2026-10-01',
      endDate: '2027-04-15',
      teamSize: 5,
      budget: 320000,
      location: 'Washington, DC'
    },
    {
      id: 7,
      name: 'Mission Guardian',
      code: 'MSN-007',
      description:
        'Improve mission security controls and operational risk management processes.',
      status: 'Active',
      priority: 'High',
      readiness: 81,
      owner: 'Nicole Harris',
      startDate: '2026-03-15',
      endDate: '2026-10-31',
      teamSize: 11,
      budget: 710000,
      location: 'Arlington, VA'
    },
    {
      id: 8,
      name: 'Project Summit',
      code: 'MSN-008',
      description:
        'Improve cross-team coordination and mission performance reporting capabilities.',
      status: 'Completed',
      priority: 'Medium',
      readiness: 100,
      owner: 'Robert Evans',
      startDate: '2026-01-10',
      endDate: '2026-07-31',
      teamSize: 7,
      budget: 390000,
      location: 'Reston, VA'
    }
  ];

  /*
   * Load missions from localStorage.
   */
  private loadMissions(): void {

    const storedMissions =
      localStorage.getItem(this.storageKey);

    if (storedMissions) {

      try {

        this.missions =
          JSON.parse(storedMissions) as Mission[];

        return;

      } catch (error) {

        console.error(
          'Unable to parse stored missions:',
          error
        );

      }
    }

    /*
     * No saved missions yet.
     * Start with portfolio demo data.
     */
    this.missions = [
      ...this.defaultMissions
    ];

    this.saveMissions();
  }

  /*
   * Save current missions to localStorage.
   */
  private saveMissions(): void {

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.missions)
    );

  }

  /*
   * GET ALL
   */
  getMissions(): Observable<Mission[]> {

    return of([...this.missions]);

  }

  /*
   * GET ONE
   */
  getMissionById(
    id: number
  ): Observable<Mission | undefined> {

    const mission =
      this.missions.find(
        mission => mission.id === id
      );

    return of(mission);

  }

  /*
   * FILTER BY STATUS
   */
  getMissionsByStatus(
    status: MissionStatus
  ): Observable<Mission[]> {

    const missions =
      this.missions.filter(
        mission =>
          mission.status === status
      );

    return of(missions);

  }

  /*
   * SEARCH
   */
  searchMissions(
    searchTerm: string
  ): Observable<Mission[]> {

    const term =
      searchTerm
        .trim()
        .toLowerCase();

    if (!term) {
      return of([...this.missions]);
    }

    const missions =
      this.missions.filter(mission => {

        return (
          mission.name
            .toLowerCase()
            .includes(term) ||

          mission.code
            .toLowerCase()
            .includes(term) ||

          mission.owner
            .toLowerCase()
            .includes(term) ||

          mission.location
            .toLowerCase()
            .includes(term)
        );

      });

    return of(missions);

  }

  /*
   * CREATE
   */
  createMission(
    mission: Omit<Mission, 'id'>
  ): Observable<Mission> {

    const newMission: Mission = {
      ...mission,
      id: this.getNextId()
    };

    this.missions.push(newMission);

    this.saveMissions();

    return of(newMission);

  }

  /*
   * UPDATE
   */
  updateMission(
    updatedMission: Mission
  ): Observable<Mission> {

    const index =
      this.missions.findIndex(
        mission =>
          mission.id === updatedMission.id
      );

    if (index === -1) {

      throw new Error(
        `Mission ${updatedMission.id} not found.`
      );

    }

    this.missions[index] = {
      ...updatedMission
    };

    this.saveMissions();

    return of(updatedMission);

  }

  /*
   * DELETE
   */
  deleteMission(
    id: number
  ): Observable<boolean> {

    const index =
      this.missions.findIndex(
        mission => mission.id === id
      );

    if (index === -1) {
      return of(false);
    }

    this.missions.splice(
      index,
      1
    );

    this.saveMissions();

    return of(true);

  }

  /*
   * RESET PORTFOLIO DATA
   *
   * Useful if someone testing your portfolio
   * changes or deletes all of the missions.
   */
  resetMissions(): Observable<Mission[]> {

    this.missions = [
      ...this.defaultMissions
    ];

    this.saveMissions();

    return of([...this.missions]);

  }

  /*
   * NEXT ID
   */
  private getNextId(): number {

    if (this.missions.length === 0) {
      return 1;
    }

    return Math.max(
      ...this.missions.map(
        mission => mission.id
      )
    ) + 1;

  }

}