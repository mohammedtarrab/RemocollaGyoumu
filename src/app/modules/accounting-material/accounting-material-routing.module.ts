import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { FoldersListComponent } from './components/folders-list/folders-list.component';
import { ViewMaterialFolderComponent } from './components/view-material-folder/view-material-folder.component';

const routes: Routes = [
  {
    path: '',
    data: { breadcrumb: '' },
    children: [
      {
        path: '',
        data: { breadcrumb: 'folders-list' },
        component: FoldersListComponent,
      },
      {
        path: `${availableRoutes.viewFolder}/:id`,
        data: { breadcrumb: 'view-folder' },
        component: ViewMaterialFolderComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AccountingMaterialRoutingModule {}
