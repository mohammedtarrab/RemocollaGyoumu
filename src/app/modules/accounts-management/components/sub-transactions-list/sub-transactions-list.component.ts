import { Component, OnDestroy, OnInit } from '@angular/core';
import { GridReadyEvent } from 'ag-grid-community';
import { AccountCategory } from '../../interfaces/category.interfaces';
import { AddTransactionDialogComponent } from '../../shared/add-transaction-dialog/add-transaction-dialog.component';
import { SubTransactionsGridComponent } from './ag-grid/sub-transactions-list.grid';

/**
 * Angular component for displaying and managing sub-transactions list.
 * This component extends the SubTransactionsGridComponent and provides additional functionality
 * for handling sub-transactions related operations.
 */
@Component({
  selector: 'app-sub-transactions-list',
  templateUrl: './sub-transactions-list.component.html',
  styleUrls: ['./sub-transactions-list.component.scss'],
})
export class SubTransactionsListComponent extends SubTransactionsGridComponent implements OnInit, OnDestroy {
  categories: AccountCategory[];
  /**
   * The ID of the main transaction.
   * @type {number}
   */
  transId: number;

  override ngOnInit(): void {
    this.transId = +this.route.snapshot.params['transId'];
    super.ngOnInit();
  }

  gridReady(event: GridReadyEvent) {
    this.initAgGrid();
  }

  /**
   * Initializes the ag-Grid with sub-transactions data.
   */
  initAgGrid() {
    this.accountsService.getSubTransactions(this.transId, this.paginationConfig.current_page).subscribe({
      next: res => {
        this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
        super.setRowData(res.data);
        this.accountsService.transactionCategories = res.categories;
        this.accountsService.amount = +res.amount;
        this.accountsService.currentBalance = +res.currentBalance;
      },
      error: err => {
        if (err.status === 422) {
          super.setRowData([]);
        }
      },
    });
  }

  /**
   * Updates the current page for sub-transactions and re-initializes the ag-Grid.
   * @param {number} e - The new page number.
   */
  updatePage(e) {
    this.accountsService.subTransactionsListCurrentPage = e;
    this.catchPagination(e);
    this.initAgGrid();
  }

  /**
   * Opens the dialog for adding a new sub-transaction.
   */
  addSubTransaction() {
    if (!this.accountsService.isAccountManager()) return;
    this.dialog
      .openDialog(AddTransactionDialogComponent, {
        height: '70vh',
        width: '40vw',
        data: { categories: this.accountsService.transactionCategories, isMain: false },
      })
      .subscribe(newSubTransData => {
        if (newSubTransData)
          this.accountsService.addNewSubTransaction(this.transId, newSubTransData).subscribe({
            next: res => {
              this.accountsService.amount = +res.amount;
              this.accountsService.currentBalance = +res.currentBalance;
              this.paginationConfig = { ...this.paginationConfig, ...res.meta };
              this.gridOptions.api.setRowData(res.subTransactions);
            },
          });
      });
  }

  /** Set the amount and balance to zero to avoid stucking values in accountsService */
  OnDestroy(): void {
    this.accountsService.amount = 0;
    this.accountsService.currentBalance = 0;
  }
}
