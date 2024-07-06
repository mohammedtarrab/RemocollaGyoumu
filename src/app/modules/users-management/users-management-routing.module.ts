import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserFormComponent } from './components/users-list/user-form/user-form.component';
import { availableRoutes } from 'src/app/core/constants/routes';
import { GroupListComponent } from './components/group-list/group-list.component';
import { UsersListComponent } from './components/users-list/users-list.component';
import { EditGroupComponent } from './components/group-list/components/edit-group/edit-group.component';
import { AddGroupComponent } from './components/group-list/components/add-group/add-group.component';
import { permissions } from 'src/app/core/constants/permissions';
import { AuthGuard } from 'src/app/core/guards/authentication.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'users-list',
    pathMatch: 'full',
  },
  {
    path: '',
    canActivate: [AuthGuard],
    data: { breadcrumb: '' },
    children: [
      {
        path: 'users-list',
        component: UsersListComponent,
        data: { breadcrumb: 'users-list', needed_permission: permissions.m1_list_user },
      },
      {
        path: 'users-list/add',
        data: { breadcrumb: 'add-new-user', needed_permission: permissions.m1_store_user },
        component: UserFormComponent,
      },
      {
        path: 'users-list/edit/:id',

        data: { breadcrumb: 'edit-user', needed_permission: permissions.m1_update_user },
        component: UserFormComponent,
      },
    ],
  },
  {
    path: availableRoutes.groupList,
    canActivate: [AuthGuard],
    data: { breadcrumb: 'groups-list' },
    children: [
      {
        path: '',
        component: GroupListComponent,
        data: { breadcrumb: '', needed_permission: permissions.m1_show_group },
      },
      { path: 'add', data: { breadcrumb: 'add-group' }, component: AddGroupComponent, canActivate: [AuthGuard] },
      {
        path: 'edit/:id',
        data: { breadcrumb: 'edit-group', needed_permission: permissions.m1_update_group },
        component: EditGroupComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UsersManagementRoutingModule {}
