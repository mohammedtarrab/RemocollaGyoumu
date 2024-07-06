import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { permissions } from 'src/app/core/constants/permissions';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthGuard } from 'src/app/core/guards/authentication.guard';
import { LayoutComponent } from './components/root/layout.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: `${availableRoutes.usersManagement}`,
    pathMatch: 'full',
  },
  {
    path: '',
    component: LayoutComponent,
    data: { breadcrumb: '' },
    children: [
      {
        path: availableRoutes.vehiclesManagement,
        data: {
          breadcrumb: availableRoutes.vehiclesManagement,
          // needed_permission: permissions.m8_module,
        },
        loadChildren: () =>
          import('../vehicles-management/vehicles-management.module').then(m => m.VehiclesManagementModule),
      },
      {
        path: availableRoutes.certificatesManagement,
        data: {
          breadcrumb: availableRoutes.certificatesManagement,
          needed_permission: permissions.m10_module,
        },
        loadChildren: () =>
          import('../certificates-management/certificates-management.module').then(m => m.CertificatesManagementModule),
      },
      {
        path: availableRoutes.salesManagement,
        data: {
          breadcrumb: availableRoutes.salesManagement,
          needed_permission: permissions.m34_module,
        },
        loadChildren: () => import('../sales-management/sales-management.module').then(m => m.SalesManagementModule),
      },
      //   {
      //   path: availableRoutes.customersManagement,
      //   data: {
      //     breadcrumb: availableRoutes.customersManagement,
      //     // needed_permission: permissions.m8_module,
      //   },
      //   loadChildren: () =>
      //     import('../customers-management/customers-management.module').then(m => m.CustomersManagementModule),
      // },
      // {
      //   path: availableRoutes.knowledgeBaseManagement,
      //   data: {
      //     breadcrumb: availableRoutes.knowledgeBaseManagement,
      //     // needed_permission: permissions.m8_module,
      //   },
      //   loadChildren: () =>
      //     import('../knowledge-base-management/knowledge-base-management.module').then(
      //       m => m.KnowledgeBaseManagementModule
      //     ),
      // },
      // {
      //   path: availableRoutes.dynamicManagement,
      //   data: {
      //     breadcrumb: availableRoutes.dynamicManagement,
      //     // needed_permission: permissions.m8_module,
      //   },
      //   loadChildren: () =>
      //     import('../dynamic-module-builder/dynamic-module-builder.module').then(m => m.DynamicModuleBuilderModule),
      // },
      {
        path: availableRoutes.usersManagement,
        canActivate: [AuthGuard],
        data: { breadcrumb: 'user-management', needed_permission: permissions.m1_module },
        loadChildren: () => import('../users-management/users-management.module').then(m => m.UsersManagementModule),
      },
      {
        path: availableRoutes.employeeTimeManagement,
        data: { breadcrumb: availableRoutes.employeeTimeManagement, needed_permission: permissions.m4_module },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../employee-work-management/employee-work-management.module').then(
            m => m.EmployeeTimeManagementModule
          ),
      },
      {
        path: availableRoutes.employeeProfileManagement,
        data: { breadcrumb: 'employee-profile-management', needed_permission: permissions.m2_module },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../employee-profile-management/employee-profile-management.module').then(
            m => m.EmployeeProfileManagementModule
          ),
      },
      {
        path: availableRoutes.companyDetailsManagement,
        data: { breadcrumb: 'company-details-management', needed_permission: permissions.m16_module },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../company-details-management/company-details-management.module').then(
            m => m.CompanyDetailsManagementModule
          ),
      },
      {
        path: availableRoutes.employeeContractManagement,
        data: { breadcrumb: 'employee-contract-management', needed_permission: permissions.m3_module },
        canActivate: [AuthGuard],

        loadChildren: () =>
          import('../employee-contract-management/employee-contract-management.module').then(
            m => m.EmployeeContractManagementModule
          ),
      },
      {
        path: availableRoutes.customersManagement,
        data: { breadcrumb: availableRoutes.customersManagement, needed_permission: permissions.m37_module },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../customers-management/customers-management.module').then(m => m.CustomersManagementModule),
      },
      {
        path: availableRoutes.overtimeManagement,
        data: { breadcrumb: 'overtime-management', needed_permission: permissions.m11_module },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../overtime-management/overtime-management.module').then(m => m.OvertimeManagementModule),
      },
      {
        path: availableRoutes.salaryManagement,
        data: { breadcrumb: availableRoutes.salaryManagement, needed_permission: permissions.m8_module },
        canActivate: [AuthGuard],
        loadChildren: () => import('../salary-management/salary-management.module').then(m => m.SalaryManagementModule),
      },
      {
        path: availableRoutes.accountsManagement,
        data: {
          breadcrumb: availableRoutes.accountsManagement,
          needed_permission: permissions.m31_module,
        },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../accounts-management/accounts-management.module').then(m => m.AccountsManagementModule),
      },
      {
        path: availableRoutes.accountingMaterial,
        data: {
          breadcrumb: availableRoutes.accountingMaterial,
          needed_permission: permissions.m32_module,
        },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../accounting-material/accounting-material.module').then(m => m.AccountingMaterialModule),
      },
      {
        path: availableRoutes.attendanceManagement,
        data: {
          breadcrumb: availableRoutes.attendanceManagement,
          needed_permission: permissions.m38_module,
        },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../attendance-management/attendance-management.module').then(m => m.AttendanceManagementModule),
      },
      {
        path: availableRoutes.calendar,
        data: {
          breadcrumb: availableRoutes.calendar,
          needed_permission: permissions.m20_module,
        },
        canActivate: [AuthGuard],
        loadChildren: () => import('../calendar/calendar.module').then(m => m.CalendarModule),
      },
      // {
      //   path: availableRoutes.chat,
      //   data: {
      //     breadcrumb: availableRoutes.chat,
      //   },
      //   // canActivate: [AuthGuard],
      //   loadChildren: () => import('../chat/chat.module').then(m => m.ChatModule),
      // },
      {
        path: availableRoutes.projectManagement,
        data: {
          breadcrumb: availableRoutes.projectManagement,
          needed_permission: permissions.m23_module,
        },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../project-management/project-management.module').then(m => m.ProjectManagementModule),
      },
      // {
      //   path: availableRoutes.dynamicManagement,
      //   data: {
      //     breadcrumb: availableRoutes.dynamicManagement,
      //     // needed_permission: permissions.m8_module,
      //   },
      //   loadChildren: () =>
      //     import('../dynamic-module-builder/dynamic-module-builder.module').then(m => m.DynamicModuleBuilderModule),
      // },
    ],
  },

  {
    path: '**',
    redirectTo: `${availableRoutes.usersManagement}`,
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LayoutRoutingModule {}
