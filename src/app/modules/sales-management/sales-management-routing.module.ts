import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { SalesListComponent } from './components/sales-list/sales-list.component';
import { SaleComponent } from './components/sale/sale.component';
import { AddSaleComponent } from './components/sale/add-sale/add-sale.component';
import { ViewSaleComponent } from './components/sale/view-sale/view-sale.component';
import { SalesPaymentsComponent } from './components/sales-payments/sales-payments.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: availableRoutes.salesList,
    pathMatch: 'full',
  },
  {
    path: availableRoutes.salesList,
    data: { breadcrumb: availableRoutes.salesList },
    children: [
      {
        path: '',
        data: { breadcrumb: '' },
        component: SalesListComponent,
      },
      {
        path: 'sale',
        component: SaleComponent,
        data: { breadcrumb: '' },
        children: [
          {
            path: '',
            redirectTo: 'add',
            pathMatch: 'full',
          },
          {
            path: 'add',
            data: { breadcrumb: 'add-sale' },
            component: AddSaleComponent,
          },
        ],
      },
      {
        path: 'sale/:id',
        data: { breadcrumb: '' },
        component: SaleComponent,
        children: [
          {
            path: '',
            redirectTo: 'view',
            pathMatch: 'full',
          },
          {
            path: 'view',
            data: { breadcrumb: 'view-sale' },
            component: ViewSaleComponent,
          },
        ],
      },
    ],
  },
  {
    path: availableRoutes.salesPayments,
    data: { breadcrumb: availableRoutes.salesPayments },
    component: SalesPaymentsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SalesManagementRoutingModule {}
