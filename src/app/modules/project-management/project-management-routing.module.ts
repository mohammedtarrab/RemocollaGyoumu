import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ClosedProjectsListComponent } from './components/closed-projects-list/closed-projects-list.component';
import { PerformanceComponent } from './components/member-performance/performance.component';
import { ProjectCharterComponent } from './components/project-charter/project-charter.component';
import { MyEntriesComponent } from './components/projects-dashboard/my-entries/my-entries.component';
import { MyTasksComponent } from './components/projects-dashboard/my-tasks/my-tasks.component';
import { ProjectsDashboardComponent } from './components/projects-dashboard/projects-dashboard.component';
import { TaskDetailsComponent } from './components/projects-dashboard/task-details/task-details.component';
import { AddProjectComponent } from './components/projects-list/add-project/add-project.component';
import { ProjectsListComponent } from './components/projects-list/projects-list.component';
import { TeamMembersPerformanceListComponent } from './components/team-members-performance-list-/team-members-performance-list-.component';
import { ProjectDetailsComponent } from './components/project-charter/project-details/project-details.component';
import { CategoriesComponent } from './components/project-charter/categories/categories.component';
import { TeamMembersComponent } from './components/project-charter/team-members/team-members.component';

const dashboardChildren = [
  { path: 'entries', data: { breadcrumb: 'entries' }, component: MyEntriesComponent },
  {
    path: 'tasks',
    data: { breadcrumb: 'tasks' },
    component: MyTasksComponent,
  },
  { path: 'performance', data: { breadcrumb: 'performance' }, component: PerformanceComponent },
];
const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'projects-list',
  },

  {
    path: 'dashboard',
    pathMatch: 'full',
    redirectTo: 'dashboard/entries',
  },

  {
    path: '',
    data: { breadcrumb: '' },
    children: [
      {
        path: 'dashboard',
        data: { breadcrumb: 'dashboard' },
        children: [
          {
            path: '',
            data: { breadcrumb: '' },
            component: ProjectsDashboardComponent,
            children: dashboardChildren,
          },
          {
            path: ':id',
            data: { breadcrumb: '' },
            component: ProjectsDashboardComponent,
            children: dashboardChildren,
          },
          {
            path: 'tasks',
            data: { breadcrumb: 'tasks' },
            children: [
              {
                path: ':id',
                data: { breadcrumb: '' },
                component: TaskDetailsComponent,
              },
            ],
          },
        ],
      },

      /**
       *start project List
       */
      {
        path: availableRoutes.projectsList,
        data: { breadcrumb: availableRoutes.projectsList },
        children: [
          {
            path: '',
            data: { breadcrumb: '' },
            component: ProjectsListComponent,
          },
          {
            path: availableRoutes.addProject,
            data: { breadcrumb: availableRoutes.addProject },
            component: AddProjectComponent,
          },
          {
            path: ':id',
            data: { breadcrumb: '' },
            component: ProjectCharterComponent,
            children: [
              {
                path: 'charter',
                data: { breadcrumb: 'project-charter' },
                component: ProjectDetailsComponent,
              },
              {
                path: '',
                data: { breadcrumb: '' },
                children: [
                  {
                    path: 'categories',
                    data: { breadcrumb: 'categories' },
                    children: [
                      {
                        path: '',
                        data: { breadcrumb: '' },
                        component: CategoriesComponent,
                      },
                      {
                        path: 'task',
                        redirectTo: 'task/:id',
                        pathMatch: 'full',
                      },
                      {
                        path: 'task',
                        data: { breadcrumb: 'task' },
                        children: [{ path: ':id', data: { breadcrumb: '' }, component: TaskDetailsComponent }],
                      },
                    ],
                  },
                ],
              },
              {
                path: 'team-members',
                data: { breadcrumb: 'team-members' },
                component: TeamMembersComponent,
              },
            ],
          },
        ],
      },
      /**
       *end project List
       */
      {
        path: availableRoutes.closedProjectsList,
        data: { breadcrumb: availableRoutes.closedProjectsList },
        children: [
          {
            path: '',
            data: { breadcrumb: '' },
            component: ClosedProjectsListComponent,
          },
          // {
          //   path: availableRoutes.addProject,
          //   data: { breadcrumb: availableRoutes.addProject },
          //   component: AddProjectComponent,
          // },
          {
            path: ':id',
            data: { breadcrumb: '' },
            component: ProjectCharterComponent,
            children: [
              {
                path: 'charter',
                data: { breadcrumb: 'project-charter' },
                component: ProjectDetailsComponent,
              },
              {
                path: '',
                data: { breadcrumb: '' },
                // component: CategoriesComponent,
                children: [
                  {
                    path: 'categories',
                    data: { breadcrumb: 'categories' },
                    children: [
                      {
                        path: '',
                        data: { breadcrumb: '' },
                        component: CategoriesComponent,
                      },
                      {
                        path: 'task',
                        data: { breadcrumb: 'task' },
                        children: [{ path: ':id', data: { breadcrumb: '' }, component: TaskDetailsComponent }],
                      },
                    ],
                  },
                ],
              },
              {
                path: 'team-members',
                data: { breadcrumb: 'team-members' },
                component: TeamMembersComponent,
              },
            ],
          },
        ],
      },

      {
        path: availableRoutes.teamMembersPerformanceList,
        data: { breadcrumb: availableRoutes.teamMembersPerformanceList },
        component: TeamMembersPerformanceListComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProjectManagementRoutingModule {}
