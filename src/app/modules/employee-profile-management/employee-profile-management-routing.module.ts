import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EmployeeAddressBookComponent } from './components/employee-address-book/employee-address-book.component';
import { EmployeeInsuranceLedgerComponent } from './components/employee-insurance-ledger/employee-insurance-ledger.component';
import { EmployeePersonalDetailsComponent } from './components/employee-personal-details/employee-personal-details.component';
import { EmployeesListComponent } from './components/employees-list/employees-list.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: availableRoutes.employeeList,
    pathMatch: 'full',
  },
  {
    path: availableRoutes.employeeList,
    data: { breadcrumb: 'employees-list' },
    component: EmployeesListComponent,
  },
  {
    path: availableRoutes.employeeAddressBook,
    data: { breadcrumb: 'employee-address-book' },
    component: EmployeeAddressBookComponent,
  },
  {
    path: availableRoutes.employeeInsuranceLedger,
    data: { breadcrumb: 'employee-insurance-ledger' },
    component: EmployeeInsuranceLedgerComponent,
  },
  {
    path: availableRoutes.employeeDetails + '/:id',
    data: { breadcrumb: 'employee' },
    component: EmployeePersonalDetailsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EmployeeProfileManagementRoutingModule {}
