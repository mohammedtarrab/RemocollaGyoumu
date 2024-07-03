import { NgModule } from '@angular/core';

import { CommonModule } from '@angular/common';
import { AccountingMaterialRoutingModule } from './accounting-material-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { FoldersListComponent } from './components/folders-list/folders-list.component';
import { FolderListActionCell } from './shared/cell-renderer/folders-list-action-cell';
import { FoldersListGrid } from './components/folders-list/ag-grid/folders-list.grid';
import { FoldersListFolderCell } from './shared/cell-renderer/folders-list-folder-cell';
import { CreateFolderDialogComponent } from './shared/dialogs/create-folder-dialog/create-folder-dialog.component';
import { ViewMaterialFolderComponent } from './components/view-material-folder/view-material-folder.component';
import { TransactionsRecordComponent } from './components/transactions-record/transactions-record.component';
import { FolderListHeaderCell } from './shared/cell-renderer/folder-list-cell';

@NgModule({
  declarations: [
    FolderListHeaderCell,
    FoldersListComponent,
    FoldersListGrid,
    FolderListActionCell,
    FoldersListFolderCell,
    CreateFolderDialogComponent,
    ViewMaterialFolderComponent,
    TransactionsRecordComponent,
  ],
  imports: [CommonModule, SharedModule, AccountingMaterialRoutingModule],
})
export class AccountingMaterialModule {}
