import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountsListComponent } from './components/accounts-list/accounts-list.component';
import { CategoriesListComponent } from './components/categories-list/categories-list.component';
import { AccountsManagementRoutingModule } from './accounts-management-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { CategoriesCell } from '../accounts-management/components/accounts-list/ag-grid/cell-renderers/category.cell';
import { CategoriesDialogComponent } from './shared/categories-dialog/categories-dialog.component';
import { AddAccountDialogComponent } from './shared/add-account-dialog/add-account-dialog.component';
import { AccountDetailsComponent } from './components/account-details/account-details.component';
import { TransactionsListComponent } from './components/transactions-list/transactions-list.component';
import { ViewAccountDetailsComponent } from './components/account-details/view-account-details/view-account-details.component';
import { EditAccountDetailsComponent } from './components/account-details/edit-account-details/edit-account-details.component';
import { TransactionsActionCell } from './components/transactions-list/ag-grid/cell-renderers/action-cell';
import { AddTransactionDialogComponent } from './shared/add-transaction-dialog/add-transaction-dialog.component';
import { AddCategoryDialogComponent } from './shared/add-category-dialog/add-category-dialog.component';
import { CategoryActionCell } from './components/categories-list/ag-grid/cell-renderers/category-actions-cell';
import { SubTransactionsListComponent } from './components/sub-transactions-list/sub-transactions-list.component';
import { SubTransactionsActionCell } from './components/sub-transactions-list/ag-grid/cell-renderers/action-cell';
import { FlagsDialogComponent } from './shared/flags-dialog/flags-dialog.component';
import { FlagCell } from './shared/cell-renderers/flag.cell';
import { FolderCell } from './shared/cell-renderers/folder.cell';
import { ChatCell } from './shared/cell-renderers/chat.cell';
import { AccountsSettingComponent } from './components/accounts-setting/accounts-setting.component';
import { AccountTypeComponent } from './components/accounts-setting/account-type/account-type.component';
import { AddAccountTypeDialogComponent } from './shared/add-account-type-dialog/add-account-type-dialog.component';
import { AccountActionCell } from './components/accounts-list/ag-grid/cell-renderers/action-cell';
import { AccountsHeaderCell } from './components/accounts-list/ag-grid/cell-renderers/accounts-header.cell';
import { TransactionHeaderCell } from './components/transactions-list/ag-grid/cell-renderers/transaction-header.cell';
import { SubTransactionHeaderCell } from './components/sub-transactions-list/ag-grid/cell-renderers/sub-transaction-header.cell';
@NgModule({
  declarations: [
    AccountsListComponent,
    CategoriesListComponent,
    CategoriesCell,
    FlagCell,
    CategoriesDialogComponent,
    AddAccountDialogComponent,
    AccountDetailsComponent,
    TransactionsListComponent,
    ViewAccountDetailsComponent,
    EditAccountDetailsComponent,
    TransactionsActionCell,
    CategoryActionCell,
    AccountActionCell,
    AddTransactionDialogComponent,
    AddCategoryDialogComponent,
    SubTransactionsListComponent,
    SubTransactionsActionCell,
    FlagsDialogComponent,
    FolderCell,
    ChatCell,
    AccountsSettingComponent,
    AccountTypeComponent,
    AddAccountTypeDialogComponent,
    AccountsHeaderCell,
    TransactionHeaderCell,
    SubTransactionHeaderCell,
  ],
  imports: [CommonModule, AccountsManagementRoutingModule, SharedModule],
})
export class AccountsManagementModule {}
