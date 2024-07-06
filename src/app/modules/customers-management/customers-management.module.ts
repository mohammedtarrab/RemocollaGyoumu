import { NgModule } from '@angular/core';
import { EditCustomerCategoryDialog } from './shared/dialogs/edit-customer-category/edit-customer-category.dialog';
  
import { CustomersHeaderCell } from './shared/cell-renderers/customers-cell';

import { CustomerDetailsDialog } from './shared/dialogs/customer-details/customer-details.dialog';

import { SharedModule } from 'src/app/shared/shared.module';
import { CustomersManagementRoutingModule } from './customers-management-routing.module';
import { CustomersListComponent } from './components/customers-list/customers-list.component';
import { CustomerEditCell } from './components/customers-list/ag-grid/cellRenderer/edit-icon.component';
import { CommonModule } from '@angular/common';
import { CustomersActionsCell } from './shared/cell-renderers/customers-action-cell';
import { ViewCustomerComponent } from './components/customer/view-customer/view-customer.component';
import { CustomerComponent } from './components/customer/customer.component';
import { AddCustomerComponent } from './components/customer/add-customer/add-customer.component';
import { EditCustomerComponent } from './components/customer/edit-customer/edit-customer.component';
import { CategoriesSettingsComponent } from './components/categories-settings/categories-settings.component';
import { CategoryCardComponent } from './components/categories-settings/components/category-card/category-card.component';
import { AgentsListComponent } from './components/agents-list/agents-list.component';

@NgModule({
  declarations: [ EditCustomerCategoryDialog,
    CustomersHeaderCell,
    CustomerDetailsDialog,
    CustomersListComponent,
    CustomerEditCell,
    CustomersActionsCell,
    ViewCustomerComponent,
    CustomerComponent,
    AddCustomerComponent,
    EditCustomerComponent,
    CategoriesSettingsComponent,
    CategoryCardComponent,
    AgentsListComponent,
  ],
  imports: [CommonModule, SharedModule, CustomersManagementRoutingModule],
  exports: [],
})
export class CustomersManagementModule {}
