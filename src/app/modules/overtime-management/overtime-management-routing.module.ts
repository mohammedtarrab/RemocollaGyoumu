import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { FillInOvertimeComponent } from './components/overtime-details/fill-in-overtime/fill-in-overtime.component'; // import { OvertimeConfirmComponent } from './components/overtime-confirm/overtime-confirm.component';
import { OvertimeListComponent } from './components/overtime-list/overtime-list.component';
import { OvertimeDetailsComponent } from './components/overtime-details/overtime-details.component';
import { ViewOvertimeComponent } from './components/overtime-details/view-overtime/view-overtime.component';
import { EditOvertimeComponent } from './components/overtime-details/edit-overtime/edit-overtime.component';

const routes: Routes = [
  {
    path: '',
    data: { breadcrumb: '' },
    children: [
      {
        path: '',
        data: { breadcrumb: availableRoutes.overtimeList },
        children: [
          {
            path: '',
            data: { breadcrumb: '' },
            component: OvertimeListComponent,
          },
          {
            path: `${availableRoutes.viewOvertime}/:id`,
            data: { breadcrumb: '' },
            component: OvertimeDetailsComponent,
            children: [
              {
                path: '',
                data: { breadcrumb: 'overtime-details' },
                component: ViewOvertimeComponent,
              },
              {
                path: availableRoutes.editOvertime,
                data: { breadcrumb: 'edit-overtime' },
                component: EditOvertimeComponent,
              },
              {
                path: availableRoutes.fillInOvertime,
                data: { breadcrumb: availableRoutes.fillInOvertime },
                component: FillInOvertimeComponent,
              },
            ],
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
export class OvertimeManagementRoutingModule {}
