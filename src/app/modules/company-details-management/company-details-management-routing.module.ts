import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CompanyDepartmentComponent } from './components/company-department/company-department.component';
import { CompanyDetailsComponent } from './components/company-details/company-details.component';
import { CompanyStructureComponent } from './components/company-structure/company-structure.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'company-details',
    pathMatch: 'full',
  },
  {
    path: '',
    data: { breadcrumb: '' },
    children: [
      {
        path: 'company-details',
        data: { breadcrumb: availableRoutes.companyDetails },
        component: CompanyDetailsComponent,
      },
      {
        path: availableRoutes.companyStructure,
        data: { breadcrumb: availableRoutes.companyStructure },
        component: CompanyStructureComponent,
      },
      {
        path: availableRoutes.companyDepartment,
        data: { breadcrumb: availableRoutes.companyDepartment },
        component: CompanyDepartmentComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CompanyDetailsManagementRoutingModule {}
