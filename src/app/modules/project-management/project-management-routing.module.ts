import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ClosedProjectsListComponent } from './components/closed-projects-list/closed-projects-list.component';
import { ProjectCharterComponent } from './components/project-charter/project-charter.component';
import { AddProjectComponent } from './components/projects-list/add-project/add-project.component';
import { ProjectsListComponent } from './components/projects-list/projects-list.component';
import { CustomerProjectsListComponent } from './components/customer-projects-list/customer-projects-list.component';
import { ClosedCustomerProjectsListComponent } from './components/closed-customer-projects-list/closed-customer-projects-list.component';
import { CustomerProjectCharterComponent } from './components/customer-project-charter/customer-project-charter.component';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: availableRoutes.projectsList,
  },
  {
    path: '',
    data: { breadcrumb: '' },
    children: [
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
            data: { breadcrumb: 'project-charter' },
            component: ProjectCharterComponent,
            children: [],
          },
        ],
      },
      {
        path: availableRoutes.customerProjectsList,
        data: { breadcrumb: availableRoutes.customerProjectsList },
        children: [
          {
            path: '',
            data: { breadcrumb: '' },
            component: CustomerProjectsListComponent,
          },
          {
            path: 'add-project/:id',
            // path: availableRoutes.addProject,
            data: { breadcrumb: availableRoutes.addProject },
            component: AddProjectComponent,
          },
          {
            path: ':id',
            data: { breadcrumb: 'project-charter' },
            component: CustomerProjectCharterComponent,
          },
        ],
      },
      {
        path: availableRoutes.closedProjectsList,
        data: { breadcrumb: availableRoutes.closedProjectsList },
        children: [
          {
            path: '',
            data: { breadcrumb: '' },
            component: ClosedProjectsListComponent,
          },
          {
            path: availableRoutes.addProject,
            data: { breadcrumb: availableRoutes.addProject },
            component: AddProjectComponent,
          },
          {
            path: ':id',
            data: { breadcrumb: 'project-charter' },
            component: ProjectCharterComponent,
          },
        ],
      },
      {
        path: availableRoutes.closedCustomerProjectsList,
        data: { breadcrumb: availableRoutes.closedCustomerProjectsList },
        children: [
          {
            path: '',
            data: { breadcrumb: '' },
            component: ClosedCustomerProjectsListComponent,
          },
          {
            path: ':id',
            data: { breadcrumb: 'project-charter' },
            component: CustomerProjectCharterComponent,
          },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProjectManagementRoutingModule {}
