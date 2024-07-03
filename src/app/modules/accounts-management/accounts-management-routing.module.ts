import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { permissions } from 'src/app/core/constants/permissions';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AccountDetailsComponent } from './components/account-details/account-details.component';
import { AccountsListComponent } from './components/accounts-list/accounts-list.component';
import { AccountsSettingComponent } from './components/accounts-setting/accounts-setting.component';
import { CategoriesListComponent } from './components/categories-list/categories-list.component';
import { SubTransactionsListComponent } from './components/sub-transactions-list/sub-transactions-list.component';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'accounts-list',
  },
  {
    path: '',
    data: { breadcrumb: '' },
    children: [
      {
        path: 'accounts-list',
        data: { breadcrumb: '' },
        children: [
          {
            path: '',
            data: { breadcrumb: availableRoutes.accountsList },
            children: [
              {
                path: '',
                data: { breadcrumb: '' },
                component: AccountsListComponent,
              },
              {
                path: availableRoutes.accountDetails + '/:id',
                data: { breadcrumb: '' },
                children: [
                  {
                    path: '',
                    data: { breadcrumb: availableRoutes.accountDetails },
                    children: [
                      { path: '', data: { breadcrumb: '' }, component: AccountDetailsComponent },
                      {
                        path: availableRoutes.mainTransaction + '/:transId/' + availableRoutes.subTransactions,
                        data: { breadcrumb: availableRoutes.subTransactions },
                        component: SubTransactionsListComponent,
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        path: availableRoutes.categoriesList,
        data: {
          breadcrumb: availableRoutes.categoriesList,
          array_permissions: [
            permissions.m31_view_list_of_category,
            permissions.m31_add_category,
            permissions.m31_edit_category,
            permissions.m31_delete_category,
          ],
        },

        component: CategoriesListComponent,
      },
      {
        path: availableRoutes.accountsSetting,
        data: {
          breadcrumb: availableRoutes.accountsSetting,
          array_permissions: [
            // TODO Should received from backend!
          ],
        },
        component: AccountsSettingComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AccountsManagementRoutingModule {}
