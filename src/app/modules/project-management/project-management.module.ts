import { NgModule } from '@angular/core';
import { ChangeStatusMemberDialog } from './shared/dialogs/change-status-member/change-status-member.dialog';
import { SelectableEmployeesListDialog } from './shared/dialogs/selectable-employees-list/selectable-employees-list.dialog';
import { ClosedProjectsListHeaderCell } from './shared/cell-renderer/closed-projects-list-cell';
import { SharedModule } from 'src/app/shared/shared.module';
import { ProjectManagementRoutingModule } from './project-management-routing.module';
import { ProjectsListComponent } from './components/projects-list/projects-list.component';
import { StarRateCell } from './shared/cell-renderer/stars-rate-cell';
import { ClosedProjectsListComponent } from './components/closed-projects-list/closed-projects-list.component';
import { ProjectCharterComponent } from './components/project-charter/project-charter.component';
import { AddProjectComponent } from './components/projects-list/add-project/add-project.component';
import { ProjectStatusCell } from './shared/cell-renderer/project-status-cell';
import { ProjectDetailsComponent } from './components/project-charter/project-details/project-details.component';
import { projectsListActionCell } from './components/projects-list/ag-grid/renderers/projects-list-action-cell';
import { CustomerProjectsListActionCell } from './components/customer-projects-list/ag-grid/renderers/customer-projects-list-action-cell';
import { projectsListHeaderCell } from './components/projects-list/ag-grid/renderers/projects-list-header-cell';
import { CustomerProjectsListHeaderCell } from './components/customer-projects-list/ag-grid/renderers/customer-projects-list-header-cell';
import { ClosedProjectsListActionCell } from './components/closed-projects-list/ag-grid/renderers/closed-projects-list-actions';
import { CustomerProjectsListComponent } from './components/customer-projects-list/customer-projects-list.component';
import { ClosedCustomerProjectsListComponent } from './components/closed-customer-projects-list/closed-customer-projects-list.component';
import { ClosedCustomerProjectsListActionCell } from './components/closed-customer-projects-list/ag-grid/renderers/closed-customer-projects-list-actions';
import { TeamMembersListGrid } from './shared/components/team-members-table/team-members-list.grid';
import { AddNewTeamMembersDialog } from './shared/dialogs/new-team-members/new-team-members.dialog';
import { AddProjectActionCell } from './shared/components/team-members-table/add-project-action.cell';
import { ProjectTimeLineChartComponent } from './shared/components/project-time-line-chart/project-time-line-chart.component';
import { MembersSpentHoursChartComponent } from './shared/components/members-spent-hours-chart/members-spent-hours-chart.component';
import { CustomerProjectDetailsComponent } from './components/customer-project-charter/customer-project-details/customer-project-details.component';
import { CustomerProjectCharterComponent } from './components/customer-project-charter/customer-project-charter.component';
import { M23StatusCell } from './shared/components/team-members-table/status-cell';
import { CustomerClosedProjectsListHeaderCell } from './shared/cell-renderer/customer-closed-projects-list-cell';
import { RoleResponsibilitiesDialogComponent } from './shared/dialogs/role-responsibilities-dialog/role-responsibilities-dialog.component';
import { SpentHoursCell } from './shared/cell-renderer/spent-hours-cell';
import { ProjectAgentsListComponent } from './shared/components/project-agents-list/project-agents-list.component';
import { TecrisCell } from './shared/cell-renderer/tecris-cell';

@NgModule({
  declarations: [
    TecrisCell,
    ChangeStatusMemberDialog,
    SelectableEmployeesListDialog,
    ClosedProjectsListHeaderCell,
    ProjectsListComponent,
    StarRateCell,
    ClosedProjectsListComponent,
    ProjectCharterComponent,
    AddProjectComponent,
    ProjectStatusCell,
    ProjectDetailsComponent,
    projectsListHeaderCell,
    CustomerProjectsListHeaderCell,
    CustomerProjectsListActionCell,
    projectsListActionCell,
    ClosedProjectsListActionCell,
    SelectableEmployeesListDialog,
    CustomerProjectsListComponent,
    ClosedCustomerProjectsListComponent,
    ClosedCustomerProjectsListActionCell,
    ClosedCustomerProjectsListComponent,
    TeamMembersListGrid,
    AddNewTeamMembersDialog,
    AddProjectActionCell,
    ProjectTimeLineChartComponent,
    MembersSpentHoursChartComponent,
    CustomerProjectDetailsComponent,
    CustomerProjectCharterComponent,
    M23StatusCell,
    CustomerClosedProjectsListHeaderCell,
    RoleResponsibilitiesDialogComponent,
    SpentHoursCell,
    ProjectAgentsListComponent,
  ],
  imports: [SharedModule, ProjectManagementRoutingModule],
})
export class ProjectManagementModule {}
