import { Component, OnInit } from '@angular/core';
import { GridReadyEvent } from 'ag-grid-community';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { AddAccountDialogComponent } from '../../shared/add-account-dialog/add-account-dialog.component';
import { AccountsGridComponent } from './ag-grid/accounts-list.grid';
/**
 * Component for managing a list of accounts.
 */
@Component({
  selector: 'app-accounts-list',
  templateUrl: './accounts-list.component.html',
  styleUrls: ['./accounts-list.component.scss'],
})
export class AccountsListComponent extends AccountsGridComponent implements OnInit, GridList {
  date;
  currentYear;
  /** Accounts list rows */
  rowData = [];
  accountsManagementData;
  /** Set the table filters */
  listOfInputs = {
    bankName: { name: 'bank-name', type: 'input', control: 'bank_name' },
    branchName: { name: 'branch-name', type: 'input', control: 'branch_name' },
    accountTypes: { name: 'account-type', type: 'list', control: 'account_type', data: [], translate: false },
    categories: { name: 'categories', type: 'list', control: 'category', data: [], translate: false },
  };
  override ngOnInit(): void {
    super.ngOnInit();
  }

  gridReady(event: GridReadyEvent) {
    this.initAgGrid();
  }

  initAgGrid() {
    this.accountsService.getAccountsList(this.paginationConfig?.current_page, this.paginationConfig?.filter).subscribe({
      next: res => {
        this.accountsManagementData = res.data;
        this.listOfInputs.accountTypes.data = res.data.accountTypes.map(el => {
          return { value: el.id, key: el.type };
        });
        this.listOfInputs.categories.data = res.data.categories.map(el => {
          return { value: el.id, key: el.name };
        });
        super.setRowData(res.data.account);
        this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
      },
      error: err => {
        if (err.status === 422) {
          super.setRowData([]);
        }
      },
    });
  }

  /**
   * Updates the date property.
   * @param {any} e - The date parameter.
   */
  updateDate(e) {
    this.catchDateParams(e);
    this.initAgGrid();
  }

  /**
   * Updates the page property.
   */
  updatePage(e) {
    this.catchPagination(e);
    this.initAgGrid();
  }

  /**
   * Updates the filter data.
   * @param {any} e - The form value for filtering.
   */
  updateFilter(e) {
    this.catchFilterData(e?.formValue);
    this.initAgGrid();
  }

  /**
   * Open a dialog for adding a new account details to the list.
   */
  addAccount() {
    if (!this.accountsService.isAccountDirector()) return;
    this.dialog
      .openDialog(AddAccountDialogComponent, {
        height: '65%',
        width: '70%',
        data: this.accountsManagementData,
      })
      .subscribe(res => {
        if (res) {
          this.gridOptions.api.applyTransaction({ add: [res.data], addIndex: 0 });
        }
      });
  }
}
