import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export type TimelineEventType =
  | 'Milestone'
  | 'Review'
  | 'Deployment'
  | 'Deadline'
  | 'Meeting';

export type TimelineEventStatus =
  | 'Upcoming'
  | 'Due Soon'
  | 'Completed'
  | 'Delayed'
  | 'Cancelled';

export type TimelineEventPriority =
  | 'Low'
  | 'Medium'
  | 'High'
  | 'Critical';

export interface TimelineEvent {
  id: number;

  title: string;
  code: string;

  description: string;

  missionId: number;

  type: TimelineEventType;

  status: TimelineEventStatus;

  priority: TimelineEventPriority;

  startDate: string;
  endDate: string;

  owner: string;

  location: string;

  completed: boolean;
}

export interface TimelineSummary {
  totalEvents: number;
  upcomingEvents: number;
  dueSoonEvents: number;
  delayedEvents: number;
  completedEvents: number;
}

@Injectable({
  providedIn: 'root'
})
export class TimelineService {

  private readonly storageKey =
    'missionpulse_timeline';

  private events: TimelineEvent[] = [];

  /*
   * Default portfolio data
   */
  private readonly defaultEvents: TimelineEvent[] = [

    {
      id: 1,

      title: 'Security Review',

      code: 'EVT-001',

      description:
        'Complete the scheduled security assessment and operational control review.',

      missionId: 1,

      type: 'Review',

      status: 'Due Soon',

      priority: 'High',

      startDate: '2026-08-28',

      endDate: '2026-08-28',

      owner: 'Sarah Mitchell',

      location: 'Washington, DC',

      completed: false
    },

    {
      id: 2,

      title: 'Deployment Readiness Review',

      code: 'EVT-002',

      description:
        'Evaluate system readiness before the planned mission deployment.',

      missionId: 2,

      type: 'Review',

      status: 'Upcoming',

      priority: 'High',

      startDate: '2026-09-03',

      endDate: '2026-09-03',

      owner: 'David Carter',

      location: 'Arlington, VA',

      completed: false
    },

    {
      id: 3,

      title: 'Resource Allocation Complete',

      code: 'EVT-003',

      description:
        'Finalize personnel and equipment allocations required for mission execution.',

      missionId: 3,

      type: 'Milestone',

      status: 'Due Soon',

      priority: 'Critical',

      startDate: '2026-08-26',

      endDate: '2026-08-26',

      owner: 'Amanda Brooks',

      location: 'Reston, VA',

      completed: false
    },

    {
      id: 4,

      title: 'Final Mission Assessment',

      code: 'EVT-004',

      description:
        'Complete the final operational assessment and readiness validation.',

      missionId: 4,

      type: 'Milestone',

      status: 'Upcoming',

      priority: 'Medium',

      startDate: '2026-09-10',

      endDate: '2026-09-10',

      owner: 'Michael Turner',

      location: 'Fairfax, VA',

      completed: false
    },

    {
      id: 5,

      title: 'Secure Platform Deployment',

      code: 'EVT-005',

      description:
        'Deploy the secure mission computing platform into the production environment.',

      missionId: 1,

      type: 'Deployment',

      status: 'Upcoming',

      priority: 'Critical',

      startDate: '2026-09-15',

      endDate: '2026-09-17',

      owner: 'Sarah Mitchell',

      location: 'Washington, DC',

      completed: false
    },

    {
      id: 6,

      title: 'Communications Upgrade',

      code: 'EVT-006',

      description:
        'Complete communications infrastructure upgrades required for mission operations.',

      missionId: 2,

      type: 'Deployment',

      status: 'Delayed',

      priority: 'High',

      startDate: '2026-08-20',

      endDate: '2026-08-30',

      owner: 'David Carter',

      location: 'Arlington, VA',

      completed: false
    },

    {
      id: 7,

      title: 'Operational Planning Session',

      code: 'EVT-007',

      description:
        'Coordinate operational objectives, staffing, resources, and upcoming mission milestones.',

      missionId: 7,

      type: 'Meeting',

      status: 'Upcoming',

      priority: 'Medium',

      startDate: '2026-09-08',

      endDate: '2026-09-08',

      owner: 'Nicole Harris',

      location: 'Arlington, VA',

      completed: false
    },

    {
      id: 8,

      title: 'Initial Architecture Review',

      code: 'EVT-008',

      description:
        'Review mission architecture, technical dependencies, and implementation risks.',

      missionId: 3,

      type: 'Review',

      status: 'Completed',

      priority: 'High',

      startDate: '2026-08-12',

      endDate: '2026-08-12',

      owner: 'James Wilson',

      location: 'Reston, VA',

      completed: true
    },

    {
      id: 9,

      title: 'Budget Review Deadline',

      code: 'EVT-009',

      description:
        'Complete mission budget review and submit updated spending projections.',

      missionId: 1,

      type: 'Deadline',

      status: 'Upcoming',

      priority: 'High',

      startDate: '2026-09-20',

      endDate: '2026-09-20',

      owner: 'Sarah Mitchell',

      location: 'Washington, DC',

      completed: false
    },

    {
      id: 10,

      title: 'Mission Closeout Review',

      code: 'EVT-010',

      description:
        'Complete final mission performance review and closeout documentation.',

      missionId: 8,

      type: 'Review',

      status: 'Completed',

      priority: 'Medium',

      startDate: '2026-07-31',

      endDate: '2026-07-31',

      owner: 'Robert Evans',

      location: 'Reston, VA',

      completed: true
    }

  ];

  constructor() {
    this.loadEvents();
  }

  /*
   * LOAD
   */

  private loadEvents(): void {

    const storedEvents =
      localStorage.getItem(
        this.storageKey
      );

    if (storedEvents) {

      try {

        this.events =
          JSON.parse(
            storedEvents
          ) as TimelineEvent[];

        return;

      } catch (error) {

        console.error(
          'Unable to load timeline events:',
          error
        );

      }

    }

    this.events = [
      ...this.defaultEvents
    ];

    this.saveEvents();
  }

  /*
   * SAVE
   */

  private saveEvents(): void {

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(
        this.events
      )
    );

  }

  /*
   * GET ALL EVENTS
   */

  getEvents():
    Observable<TimelineEvent[]> {

    return of([
      ...this.events
    ]);

  }

  /*
   * GET EVENT BY ID
   */

  getEventById(
    id: number
  ): Observable<TimelineEvent | undefined> {

    const event =
      this.events.find(
        event =>
          event.id === id
      );

    return of(event);

  }

  /*
   * GET EVENTS FOR A MISSION
   */

  getEventsByMission(
    missionId: number
  ): Observable<TimelineEvent[]> {

    return of(
      this.events.filter(
        event =>
          event.missionId === missionId
      )
    );

  }

  /*
   * GET EVENTS BY STATUS
   */

  getEventsByStatus(
    status: TimelineEventStatus
  ): Observable<TimelineEvent[]> {

    return of(
      this.events.filter(
        event =>
          event.status === status
      )
    );

  }

  /*
   * GET EVENTS BY TYPE
   */

  getEventsByType(
    type: TimelineEventType
  ): Observable<TimelineEvent[]> {

    return of(
      this.events.filter(
        event =>
          event.type === type
      )
    );

  }

  /*
   * SEARCH
   */

  searchEvents(
    searchTerm: string
  ): Observable<TimelineEvent[]> {

    const term =
      searchTerm
        .trim()
        .toLowerCase();

    if (!term) {

      return of([
        ...this.events
      ]);

    }

    const results =
      this.events.filter(
        event =>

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

          event.description
            .toLowerCase()
            .includes(term)
      );

    return of(results);

  }

  /*
   * SUMMARY
   */

  getSummary():
    Observable<TimelineSummary> {

    const totalEvents =
      this.events.length;

    const upcomingEvents =
      this.events.filter(
        event =>
          event.status === 'Upcoming'
      ).length;

    const dueSoonEvents =
      this.events.filter(
        event =>
          event.status === 'Due Soon'
      ).length;

    const delayedEvents =
      this.events.filter(
        event =>
          event.status === 'Delayed'
      ).length;

    const completedEvents =
      this.events.filter(
        event =>
          event.status === 'Completed'
      ).length;

    return of({
      totalEvents,
      upcomingEvents,
      dueSoonEvents,
      delayedEvents,
      completedEvents
    });

  }

  /*
   * CREATE EVENT
   */

  createEvent(
    event: Omit<TimelineEvent, 'id'>
  ): Observable<TimelineEvent> {

    const newEvent: TimelineEvent = {
      ...event,

      id: this.getNextId()
    };

    this.events.push(
      newEvent
    );

    this.saveEvents();

    return of(newEvent);

  }

  /*
   * UPDATE EVENT
   */

  updateEvent(
    updatedEvent: TimelineEvent
  ): Observable<TimelineEvent> {

    const index =
      this.events.findIndex(
        event =>
          event.id ===
          updatedEvent.id
      );

    if (index === -1) {

      throw new Error(
        `Timeline event ${updatedEvent.id} not found.`
      );

    }

    this.events[index] = {
      ...updatedEvent
    };

    this.saveEvents();

    return of(updatedEvent);

  }

  /*
   * MARK EVENT COMPLETED
   */

  completeEvent(
    id: number
  ): Observable<TimelineEvent | undefined> {

    const event =
      this.events.find(
        event =>
          event.id === id
      );

    if (!event) {
      return of(undefined);
    }

    event.completed = true;

    event.status =
      'Completed';

    this.saveEvents();

    return of({
      ...event
    });

  }

  /*
   * MARK EVENT DELAYED
   */

  delayEvent(
    id: number
  ): Observable<TimelineEvent | undefined> {

    const event =
      this.events.find(
        event =>
          event.id === id
      );

    if (!event) {
      return of(undefined);
    }

    event.completed = false;

    event.status =
      'Delayed';

    this.saveEvents();

    return of({
      ...event
    });

  }

  /*
   * DELETE EVENT
   */

  deleteEvent(
    id: number
  ): Observable<boolean> {

    const index =
      this.events.findIndex(
        event =>
          event.id === id
      );

    if (index === -1) {
      return of(false);
    }

    this.events.splice(
      index,
      1
    );

    this.saveEvents();

    return of(true);

  }

  /*
   * RESET PORTFOLIO DATA
   */

  resetEvents():
    Observable<TimelineEvent[]> {

    this.events = [
      ...this.defaultEvents
    ];

    this.saveEvents();

    return of([
      ...this.events
    ]);

  }

  /*
   * NEXT ID
   */

  private getNextId(): number {

    if (
      this.events.length === 0
    ) {
      return 1;
    }

    return Math.max(
      ...this.events.map(
        event =>
          event.id
      )
    ) + 1;

  }

}