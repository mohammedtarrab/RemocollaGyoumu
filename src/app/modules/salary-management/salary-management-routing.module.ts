import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EditSalaryDetailsComponent } from './components/salary-details/edit/edit-salary-details.component';
import { SalaryDetailsComponent } from './components/salary-details/salary-details.component';
import { ViewSalaryDetailsComponent } from './components/salary-details/view/view-salary-details.component';
import { SalaryListComponent } from './components/salary-list/salary-list.component';

const routes: Routes = [
  { path: '', data: { breadcrumb: 'salary-list' }, component: SalaryListComponent },

  {
    path: availableRoutes.salaryDetails + '/:id',
    data: { breadcrumb: 'salary-details' },

    component: SalaryDetailsComponent,
    children: [
      {
        path: '',
        component: ViewSalaryDetailsComponent,

        data: { breadcrumb: '' },
      },
      {
        path: 'edit',
        component: EditSalaryDetailsComponent,
        data: { breadcrumb: 'edit' },
      },
      {
        path: 'fill-in',
        component: EditSalaryDetailsComponent,

        data: { breadcrumb: 'fill-in' },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SalaryManagementRoutingModule {}
