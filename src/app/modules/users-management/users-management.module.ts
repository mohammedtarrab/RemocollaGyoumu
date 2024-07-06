import { NgModule } from '@angular/core';
import { GroupConfirmationMessageDialog } from './shared/dialogs/group-confirmation-message/group-confirmation-message.dialog';
import { CommonModule } from '@angular/common';
import { UsersManagementRoutingModule } from './users-management-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { UsersListComponent } from './components/users-list/users-list.component';
import { UserNameCell } from '../../shared/components/ag-grid/cellRenderer/user-name.component';
import { RolesCell } from './shared/cellRenderer/roles.component';
import { HeaderCell } from './shared/cellRenderer/header.component';
import { StatusCell } from './shared/cellRenderer/status-cell.component';
import { UserListActionsComponent } from './shared/cellRenderer/user-list-actions.component';
import { GroupListComponent } from './components/group-list/group-list.component';
import { GroupCellAction } from './components/group-list/cellRenderer/action.cell';
import { ViewGroupComponent } from './components/group-list/dialogs/view-group/view-group.component';
import { RolesGroupComponent } from './components/group-list/components/edit-group/roles-group/roles-group.component';
import { UserInfoDialogComponent } from './shared/dialogs/user-info/user-info-dialog.component';
import { AddGroupComponent } from './components/group-list/components/add-group/add-group.component';
import { FirstGroupStepperComponent } from './components/group-list/components/add-group/first-group-stepper/first-group-stepper.component';
import { SecondGroupStepperComponent } from './components/group-list/components/add-group/second-group-stepper/second-group-stepper.component';
import { ThirdGroupStepperComponent } from './components/group-list/components/add-group/third-group-stepper/third-group-stepper.component';
import { UserGroupsCell } from './shared/cellRenderer/user-groups.component';
import { EditGroupComponent } from './components/group-list/components/edit-group/edit-group.component';
import { UsersGroupComponent } from './components/group-list/components/edit-group/users-group/users-group.component';
import { ViewRolesComponent } from './components/users-list/dialogs/view-roles/view-roles.component';
import { UserFormComponent } from './components/users-list/user-form/user-form.component';
import { ViewGroupsComponent } from './components/users-list/dialogs/view-groups/view-groups.component';
import { DeleteDialogComponent } from './shared/dialogs/delete-user/delete-dialog.component';
import { UsersTableComponent } from './shared/users-table/users-table.component';
import { DateCell } from './shared/cellRenderer/date-cell.component';
import { ChangeStatusComponent } from './shared/dialogs/change-status/change-status.component';
import { HeaderGroupCell } from './shared/cellRenderer/header-group.component';
import { CheckboxRenderer } from './shared/cellRenderer/checkbox-renderer.component';
import { HeaderCheckboxRenderer } from './shared/cellRenderer/headerCheckbox.component';

@NgModule({
  declarations: [ GroupConfirmationMessageDialog,
    UsersListComponent,
    UserFormComponent,
    UserNameCell,
    RolesCell,
    HeaderCell,
    HeaderGroupCell,
    StatusCell,
    UserListActionsComponent,
    GroupListComponent,
    GroupCellAction,
    ViewGroupComponent,
    EditGroupComponent,
    UsersGroupComponent,
    UserGroupsCell,
    UserInfoDialogComponent,
    RolesGroupComponent,
    AddGroupComponent,
    FirstGroupStepperComponent,
    SecondGroupStepperComponent,
    ThirdGroupStepperComponent,
    ViewRolesComponent,
    ViewGroupsComponent,
    DeleteDialogComponent,
    UsersTableComponent,
    DateCell,
    ChangeStatusComponent,
    CheckboxRenderer,
    HeaderCheckboxRenderer,
  ],
  imports: [CommonModule, UsersManagementRoutingModule, SharedModule],
  exports: [
    UsersListComponent,
    UserNameCell,
    RolesCell,
    HeaderCell,
    HeaderGroupCell,
    StatusCell,
    DateCell,
    GroupCellAction,
    ViewGroupComponent,
    UsersGroupComponent,
    ViewRolesComponent,
    ViewGroupsComponent,
  ],
})
export class UsersManagementModule {}
