import { NgModule } from '@angular/core';
import { ChangeAssignedMemberDialog } from './shared/dialogs/change-assigned-member/change-assigned-member.dialog';
import { EvaluateTaskDialog } from './shared/dialogs/evaluate-task/evaluate-task.dialog';
import { ChangeStatusMemberDialog } from './shared/dialogs/change-status-member/change-status-member.dialog';
import { DashboardEntryDialog } from './shared/dialogs/dashboard-entry/dashboard-entry.dialog';
import { SelectableEmployeesListDialog } from './shared/dialogs/selectable-employees-list/selectable-employees-list.dialog';
import { ClosedProjectsListHeaderCell } from './shared/cell-renderer/closed-projects-list-cell';
import { TeamMembersPerformanceListHeaderCell } from './shared/cell-renderer/team-members-performance-list-cell';
import { AddCategoryDialog } from './shared/dialogs/add-category/add-category.dialog';
import { EntriesLinksDialog } from './shared/dialogs/entries-links/entries-links.dialog';
import { SharedModule } from 'src/app/shared/shared.module';
import { ProjectManagementRoutingModule } from './project-management-routing.module';
import { ProjectsDashboardComponent } from './components/projects-dashboard/projects-dashboard.component';
import { MyEntriesComponent } from './components/projects-dashboard/my-entries/my-entries.component';
import { MyTasksComponent } from './components/projects-dashboard/my-tasks/my-tasks.component';
import { ProjectsListComponent } from './components/projects-list/projects-list.component';
import { StarRateCell } from './shared/cell-renderer/stars-rate-cell';
import { TaskComponent } from './shared/components/task/task.component';
import { ClosedProjectsListComponent } from './components/closed-projects-list/closed-projects-list.component';
import { EntryComponent } from './shared/components/entry/entry.component';
import { TeamMembersPerformanceListComponent } from './components/team-members-performance-list-/team-members-performance-list-.component';
import { TaskDetailsComponent } from './components/projects-dashboard/task-details/task-details.component';
import { ProjectCharterComponent } from './components/project-charter/project-charter.component';
import { CategoriesComponent } from './components/project-charter/categories/categories.component';
import { TeamMembersComponent } from './components/project-charter/team-members/team-members.component';
import { DeleteActionCell } from './components/project-charter/team-members/ag-grid/cell-renderers/delete-action-cell';
import { AddTaskDialog } from './shared/dialogs/add-task/add-task.dialog';
import { AddProjectComponent } from './components/projects-list/add-project/add-project.component';
import { MembersFilterPipe } from './shared/pipes/members.pipe';
import { PerformanceComponent } from './components/member-performance/performance.component';
import { ProjectStatusCell } from './shared/cell-renderer/project-status-cell';
import { ProjectDetailsComponent } from './components/project-charter/project-details/project-details.component';
import { ProjectsListActionCell } from './components/projects-list/ag-grid/renderers/projects-list-action-cell';
import { ProjectsListHeaderCell } from './components/projects-list/ag-grid/renderers/projects-list-header-cell';
import { StatusCell } from './components/project-charter/team-members/ag-grid/cell-renderers/status-cell';
import { EntryTimerDialog } from './shared/dialogs/entry-timer/entry-timer.dialog';
import { ClosedProjectsListActionCell } from './components/closed-projects-list/ag-grid/projects-list-action-cell';
import { StarsRateComponent } from './shared/components/stars-rate/stars-rate.component';
import { TaskDetailsGridComponent } from './components/projects-dashboard/task-details/ag-grid/task-details.grid';
import { DurationCellComponent } from './shared/cell-renderer/duration.component';
import { TaskStatusChartComponent } from './components/project-charter/project-details/charts/task-status-chart/task-status-chart.component';
import { SpentHoursChartComponent } from './components/project-charter/project-details/charts/spent-hours-chart/spent-hours-chart.component';
import { TotalCell } from './shared/cell-renderer/total-cell';
import { ShieldCell } from './components/project-charter/team-members/ag-grid/cell-renderers/shiled-cell';
import { ChangeTaskComponent } from './shared/dialogs/change-task/change-task.component';
@NgModule({
  declarations: [
    TotalCell,
    TaskDetailsGridComponent,
    ChangeAssignedMemberDialog,
    EvaluateTaskDialog,
    ChangeStatusMemberDialog,
    EntryTimerDialog,
    DashboardEntryDialog,
    StatusCell,
    SelectableEmployeesListDialog,
    ClosedProjectsListHeaderCell,
    TeamMembersPerformanceListHeaderCell,
    AddTaskDialog,
    AddCategoryDialog,
    EntriesLinksDialog,
    ProjectsDashboardComponent,
    MyEntriesComponent,
    MyTasksComponent,
    ProjectsListComponent,
    StarRateCell,
    ClosedProjectsListComponent,
    TaskComponent,
    TeamMembersPerformanceListComponent,
    EntryComponent,
    TaskDetailsComponent,
    ProjectCharterComponent,
    CategoriesComponent,
    TeamMembersComponent,
    DeleteActionCell,
    AddProjectComponent,
    MembersFilterPipe,
    PerformanceComponent,
    ProjectStatusCell,
    ProjectDetailsComponent,
    ProjectsListHeaderCell,
    ProjectsListActionCell,
    ClosedProjectsListActionCell,
    StarsRateComponent,
    DurationCellComponent,
    TaskStatusChartComponent,
    SpentHoursChartComponent,
    ShieldCell,
    ChangeTaskComponent
  ],
  imports: [SharedModule, ProjectManagementRoutingModule],
})
export class ProjectManagementModule {}
