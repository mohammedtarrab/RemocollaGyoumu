import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { permissions } from 'src/app/core/constants/permissions';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AttendanceListComponent } from './components/attendance-list/attendance-list.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: availableRoutes.attendanceList,
    pathMatch: 'full',
  },
  {
    path: availableRoutes.attendanceList,
    data: { breadcrumb: '' },
    children: [
      {
        path: '',
        data: {
          breadcrumb: availableRoutes.attendanceList,
          array_permissions: [permissions.m38_attendance_list],
        },
        component: AttendanceListComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AttendanceManagementRoutingModule {}
