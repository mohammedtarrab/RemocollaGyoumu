import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { TableDetailsComponent } from './components/table-details/table-details.component';
import { TablesListComponent } from './components/tables-list/tables-list.component';

const routes: Routes = [
  {
    path: '',
    data: { breadcrumb: availableRoutes.dynamicTablesList },
    children: [
      { path: '', data: { breadcrumb: '' }, component: TablesListComponent },
      {
        path: `${availableRoutes.dynamicTableDetails}/:id`,
        data: { breadcrumb: availableRoutes.dynamicTableDetails },
        component: TableDetailsComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DynamicManagementRoutingModule {}
