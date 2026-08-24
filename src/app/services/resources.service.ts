import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export type ResourceType =
  | 'Personnel'
  | 'Equipment'
  | 'Technology'
  | 'Facility';

export type ResourceStatus =
  | 'Available'
  | 'Assigned'
  | 'Limited'
  | 'Unavailable';

export interface Resource {
  id: number;

  name: string;
  code: string;

  type: ResourceType;
  status: ResourceStatus;

  missionId: number | null;

  role: string;

  capacity: number;
  allocated: number;

  location: string;

  cost: number;

  lastUpdated: string;
}

export interface ResourceSummary {
  totalResources: number;
  availableResources: number;
  assignedResources: number;
  limitedResources: number;
  averageUtilization: number;
}

@Injectable({
  providedIn: 'root'
})
export class ResourcesService {

  private readonly storageKey =
    'missionpulse_resources';

  private resources: Resource[] = [];

  private readonly defaultResources: Resource[] = [

    {
      id: 1,
      name: 'Cyber Operations Team',
      code: 'RES-001',
      type: 'Personnel',
      status: 'Assigned',
      missionId: 1,
      role: 'Security Operations',
      capacity: 12,
      allocated: 11,
      location: 'Washington, DC',
      cost: 185000,
      lastUpdated: '2026-08-20'
    },

    {
      id: 2,
      name: 'Systems Engineering Team',
      code: 'RES-002',
      type: 'Personnel',
      status: 'Assigned',
      missionId: 2,
      role: 'Systems Engineering',
      capacity: 9,
      allocated: 8,
      location: 'Arlington, VA',
      cost: 160000,
      lastUpdated: '2026-08-21'
    },

    {
      id: 3,
      name: 'Rapid Response Unit',
      code: 'RES-003',
      type: 'Personnel',
      status: 'Limited',
      missionId: 3,
      role: 'Operational Response',
      capacity: 15,
      allocated: 15,
      location: 'Reston, VA',
      cost: 220000,
      lastUpdated: '2026-08-22'
    },

    {
      id: 4,
      name: 'Infrastructure Team',
      code: 'RES-004',
      type: 'Personnel',
      status: 'Assigned',
      missionId: 4,
      role: 'Infrastructure Support',
      capacity: 8,
      allocated: 6,
      location: 'Fairfax, VA',
      cost: 145000,
      lastUpdated: '2026-08-18'
    },

    {
      id: 5,
      name: 'Secure Compute Cluster',
      code: 'RES-005',
      type: 'Technology',
      status: 'Assigned',
      missionId: 1,
      role: 'Mission Computing',
      capacity: 100,
      allocated: 74,
      location: 'Washington, DC',
      cost: 325000,
      lastUpdated: '2026-08-23'
    },

    {
      id: 6,
      name: 'Mobile Command System',
      code: 'RES-006',
      type: 'Equipment',
      status: 'Assigned',
      missionId: 3,
      role: 'Field Command',
      capacity: 10,
      allocated: 9,
      location: 'Reston, VA',
      cost: 280000,
      lastUpdated: '2026-08-19'
    },

    {
      id: 7,
      name: 'Analytics Platform',
      code: 'RES-007',
      type: 'Technology',
      status: 'Available',
      missionId: null,
      role: 'Mission Analytics',
      capacity: 100,
      allocated: 25,
      location: 'Arlington, VA',
      cost: 195000,
      lastUpdated: '2026-08-21'
    },

    {
      id: 8,
      name: 'Operations Center Alpha',
      code: 'RES-008',
      type: 'Facility',
      status: 'Assigned',
      missionId: 7,
      role: 'Command Operations',
      capacity: 40,
      allocated: 27,
      location: 'Arlington, VA',
      cost: 410000,
      lastUpdated: '2026-08-17'
    },

    {
      id: 9,
      name: 'Data Engineering Team',
      code: 'RES-009',
      type: 'Personnel',
      status: 'Available',
      missionId: null,
      role: 'Data Engineering',
      capacity: 6,
      allocated: 2,
      location: 'Alexandria, VA',
      cost: 130000,
      lastUpdated: '2026-08-22'
    },

    {
      id: 10,
      name: 'Communications Package',
      code: 'RES-010',
      type: 'Equipment',
      status: 'Limited',
      missionId: 2,
      role: 'Secure Communications',
      capacity: 20,
      allocated: 19,
      location: 'Washington, DC',
      cost: 175000,
      lastUpdated: '2026-08-20'
    }

  ];

  constructor() {
    this.loadResources();
  }

  private loadResources(): void {

    const storedResources =
      localStorage.getItem(
        this.storageKey
      );

    if (storedResources) {

      try {

        this.resources =
          JSON.parse(
            storedResources
          ) as Resource[];

        return;

      } catch (error) {

        console.error(
          'Unable to load resources:',
          error
        );

      }

    }

    this.resources = [
      ...this.defaultResources
    ];

    this.saveResources();
  }

  private saveResources(): void {

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(
        this.resources
      )
    );

  }

  getResources():
    Observable<Resource[]> {

    return of([
      ...this.resources
    ]);

  }

  getResourceById(
    id: number
  ): Observable<Resource | undefined> {

    const resource =
      this.resources.find(
        resource =>
          resource.id === id
      );

    return of(resource);
  }

  getResourcesByMission(
    missionId: number
  ): Observable<Resource[]> {

    return of(
      this.resources.filter(
        resource =>
          resource.missionId === missionId
      )
    );

  }

  getResourcesByType(
    type: ResourceType
  ): Observable<Resource[]> {

    return of(
      this.resources.filter(
        resource =>
          resource.type === type
      )
    );

  }

  getResourcesByStatus(
    status: ResourceStatus
  ): Observable<Resource[]> {

    return of(
      this.resources.filter(
        resource =>
          resource.status === status
      )
    );

  }

  searchResources(
    searchTerm: string
  ): Observable<Resource[]> {

    const term =
      searchTerm
        .trim()
        .toLowerCase();

    if (!term) {

      return of([
        ...this.resources
      ]);

    }

    return of(
      this.resources.filter(resource =>

        resource.name
          .toLowerCase()
          .includes(term) ||

        resource.code
          .toLowerCase()
          .includes(term) ||

        resource.role
          .toLowerCase()
          .includes(term) ||

        resource.location
          .toLowerCase()
          .includes(term)

      )
    );

  }

  getUtilization(
    resource: Resource
  ): number {

    if (resource.capacity <= 0) {
      return 0;
    }

    return Math.min(
      100,
      Math.round(
        (
          resource.allocated /
          resource.capacity
        ) * 100
      )
    );

  }

  getAvailableCapacity(
    resource: Resource
  ): number {

    return Math.max(
      0,
      resource.capacity -
      resource.allocated
    );

  }

  getSummary():
    Observable<ResourceSummary> {

    const totalResources =
      this.resources.length;

    const availableResources =
      this.resources.filter(
        resource =>
          resource.status === 'Available'
      ).length;

    const assignedResources =
      this.resources.filter(
        resource =>
          resource.status === 'Assigned'
      ).length;

    const limitedResources =
      this.resources.filter(
        resource =>
          resource.status === 'Limited'
      ).length;

    const averageUtilization =
      totalResources === 0
        ? 0
        : Math.round(
            this.resources.reduce(
              (total, resource) =>
                total +
                this.getUtilization(
                  resource
                ),
              0
            ) / totalResources
          );

    return of({
      totalResources,
      availableResources,
      assignedResources,
      limitedResources,
      averageUtilization
    });

  }

  createResource(
    resource: Omit<Resource, 'id'>
  ): Observable<Resource> {

    const newResource: Resource = {
      ...resource,
      id: this.getNextId()
    };

    newResource.allocated =
      Math.min(
        newResource.allocated,
        newResource.capacity
      );

    this.resources.push(
      newResource
    );

    this.saveResources();

    return of(newResource);

  }

  updateResource(
    updatedResource: Resource
  ): Observable<Resource> {

    const index =
      this.resources.findIndex(
        resource =>
          resource.id ===
          updatedResource.id
      );

    if (index === -1) {

      throw new Error(
        `Resource ${updatedResource.id} not found.`
      );

    }

    const normalizedResource: Resource = {
      ...updatedResource,

      allocated:
        Math.min(
          Math.max(
            0,
            updatedResource.allocated
          ),
          updatedResource.capacity
        ),

      lastUpdated:
        new Date()
          .toISOString()
          .split('T')[0]
    };

    this.resources[index] =
      normalizedResource;

    this.saveResources();

    return of({
      ...normalizedResource
    });

  }

  assignResource(
    resourceId: number,
    missionId: number
  ): Observable<Resource | undefined> {

    const resource =
      this.resources.find(
        resource =>
          resource.id === resourceId
      );

    if (!resource) {
      return of(undefined);
    }

    resource.missionId =
      missionId;

    resource.status =
      this.getUtilization(resource) >= 90
        ? 'Limited'
        : 'Assigned';

    resource.lastUpdated =
      new Date()
        .toISOString()
        .split('T')[0];

    this.saveResources();

    return of({
      ...resource
    });

  }

  unassignResource(
    resourceId: number
  ): Observable<Resource | undefined> {

    const resource =
      this.resources.find(
        resource =>
          resource.id === resourceId
      );

    if (!resource) {
      return of(undefined);
    }

    resource.missionId = null;

    resource.status =
      'Available';

    resource.lastUpdated =
      new Date()
        .toISOString()
        .split('T')[0];

    this.saveResources();

    return of({
      ...resource
    });

  }

  allocateResource(
    resourceId: number,
    amount: number
  ): Observable<Resource | undefined> {

    const resource =
      this.resources.find(
        resource =>
          resource.id === resourceId
      );

    if (!resource) {
      return of(undefined);
    }

    resource.allocated =
      Math.min(
        resource.capacity,
        Math.max(
          0,
          amount
        )
      );

    this.updateStatusFromUtilization(
      resource
    );

    resource.lastUpdated =
      new Date()
        .toISOString()
        .split('T')[0];

    this.saveResources();

    return of({
      ...resource
    });

  }

  deleteResource(
    id: number
  ): Observable<boolean> {

    const index =
      this.resources.findIndex(
        resource =>
          resource.id === id
      );

    if (index === -1) {
      return of(false);
    }

    this.resources.splice(
      index,
      1
    );

    this.saveResources();

    return of(true);

  }

  resetResources():
    Observable<Resource[]> {

    this.resources = [
      ...this.defaultResources
    ];

    this.saveResources();

    return of([
      ...this.resources
    ]);

  }

  private updateStatusFromUtilization(
    resource: Resource
  ): void {

    if (
      resource.status ===
      'Unavailable'
    ) {
      return;
    }

    const utilization =
      this.getUtilization(
        resource
      );

    if (resource.missionId === null) {

      resource.status =
        'Available';

      return;
    }

    if (utilization >= 90) {

      resource.status =
        'Limited';

      return;
    }

    resource.status =
      'Assigned';

  }

  private getNextId(): number {

    if (
      this.resources.length === 0
    ) {
      return 1;
    }

    return Math.max(
      ...this.resources.map(
        resource =>
          resource.id
      )
    ) + 1;

  }

}