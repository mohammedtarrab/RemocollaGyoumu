import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { CustomersManagementComponent } from './components/customers-management.component';
import { CustomersListComponent } from './components/customers-list/customers-list.component';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CustomerComponent } from './components/customer/customer.component';
import { ViewCustomerComponent } from './components/customer/view-customer/view-customer.component';
import { AddCustomerComponent } from './components/customer/add-customer/add-customer.component';
import { EditCustomerComponent } from './components/customer/edit-customer/edit-customer.component';
import { CategoriesSettingsComponent } from './components/categories-settings/categories-settings.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'customers-list',
    pathMatch: 'full',
  },
  {
    path: 'customers-list',
    data: { breadcrumb: availableRoutes.customersList },
    children: [
      {
        path: '',
        data: { breadcrumb: '' },
        component: CustomersListComponent,
      },
      {
        path: 'customer',
        data: { breadcrumb: '' },
        component: CustomerComponent,
        children: [
          {
            path: 'add',
            data: { breadcrumb: 'add-customer' },
            component: AddCustomerComponent,
          },
        ],
      },
      {
        path: 'customer/:id',
        data: { breadcrumb: '' },
        component: CustomerComponent,
        children: [
          {
            path: '',
            redirectTo: 'view',
            pathMatch: 'full',
          },
          {
            path: 'view',
            data: { breadcrumb: 'customer-details' },
            component: ViewCustomerComponent,
          },
          {
            path: 'edit',
            data: { breadcrumb: 'customer-details' },
            component: EditCustomerComponent,
          },
        ],
      },
    ],
  },
  {
    path: availableRoutes.categoriesSettings,
    data: { breadcrumb: availableRoutes.categoriesSettings },
    component: CategoriesSettingsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CustomersManagementRoutingModule {}
