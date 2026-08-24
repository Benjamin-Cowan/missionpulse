import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./components/login/login')
        .then(m => m.LoginComponent)
  },
  {
  path: 'help',
  loadComponent: () =>
    import('./components/help/help')
      .then(m => m.Help)
},
  {
    path: '',
    loadComponent: () =>
      import('./components/layout/layout')
        .then(m => m.Layout),

    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./components/dashboard/dashboard')
            .then(m => m.DashboardComponent)
      },
      {
        path: 'missions',
        loadComponent: () =>
          import('./components/missions/missions')
            .then(m => m.Missions)
      },
      {
  path: 'missions/new',
  loadComponent: () =>
    import('./components/new-mission/new-mission')
      .then(m => m.NewMissionComponent)
},{
  path: 'missions/:id/edit',
  loadComponent: () =>
    import('./components/edit-mission/edit-mission')
      .then(m => m.EditMissionComponent)
},{
  path: 'missions/:id',
  loadComponent: () =>
    import('./components/mission-details/mission-details')
      .then(m => m.MissionDetailsComponent)
},
      {
        path: 'resources',
        loadComponent: () =>
          import('./components/resources/resources')
            .then(m => m.Resources)
      },
      {
  path: 'resources/new',
  loadComponent: () =>
    import('./components/new-resource/new-resource')
      .then(m => m.NewResourceComponent)
},
      {
        path: 'risks',
        loadComponent: () =>
          import('./components/risks/risks')
            .then(m => m.Risks)
      },
      {
  path: 'risks/new',
  loadComponent: () =>
    import('./components/new-risk/new-risk')
      .then(m => m.NewRiskComponent)
},
      {
        path: 'timeline',
        loadComponent: () =>
          import('./components/timeline/timeline')
            .then(m => m.Timeline)
      },
      {
  path: 'timeline/new',
  loadComponent: () =>
    import('./components/new-event/new-event')
      .then(m => m.NewEventComponent)
},
      {
        path: 'reports',
        loadComponent: () =>
          import('./components/reports/reports')
            .then(m => m.Reports)
      },
      {
  path: 'reports/new',
  loadComponent: () =>
    import('./components/new-report/new-report')
      .then(m => m.NewReportComponent)
},
{
  path: 'reports/:id',
  loadComponent: () =>
    import('./components/report-details/report-details')
      .then(m => m.ReportDetailsComponent)
},
      {
        path: 'team',
        loadComponent: () =>
          import('./components/team/team')
            .then(m => m.Team)
      },
      {
  path: 'team/new',
  loadComponent: () =>
    import('./components/new-team-member/new-team-member')
      .then(m => m.NewTeamMemberComponent)
},
{
  path: 'team/:id/edit',
  loadComponent: () =>
    import('./components/edit-team-member/edit-team-member')
      .then(m => m.EditTeamMemberComponent)
},{
  path: 'team/:id',
  loadComponent: () =>
    import('./components/team-member-details/team-member-details')
      .then(m => m.TeamMemberDetailsComponent)
}
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];