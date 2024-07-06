import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AccountsService } from 'src/app/modules/accounts-management/services/accounts.service';
import { AddTransactionDialogComponent } from 'src/app/modules/accounts-management/shared/add-transaction-dialog/add-transaction-dialog.component';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
/**
 * Custom Angular component for rendering action buttons in sub-transactions grid.
 * This component provides edit and delete buttons for sub-transactions.
 */
@Component({
  template: `
    <div class="action-buttons">
      <button
        mat-stroked-button
        color="yellow"
        (click)="updateSubTransaction()"
        matTooltipPosition="above"
        [matTooltip]="!accountsService.isAccountManager() ? ('permission-needed' | translate) : null"
        [ngClass]="{ 'custom-disabled-button': !accountsService.isAccountManager() }"
        tooltip
        [tooltipContent]="'buttons.edit' | translate">
        <mat-icon svgIcon="edit_list"></mat-icon>
      </button>
      <button
        mat-stroked-button
        color="red"
        (click)="deleteSubTransaction()"
        matTooltipPosition="above"
        [matTooltip]="!accountsService.isAccountManager() ? ('permission-needed' | translate) : null"
        [ngClass]="{ 'custom-disabled-button': !accountsService.isAccountManager() }">
        <mat-icon svgIcon="delete_bin"></mat-icon>
      </button>
    </div>
  `,
  styles: [
    `
      .action-buttons {
        display: flex;
      }
    `,
  ],
})
export class SubTransactionsActionCell implements ICellRendererAngularComp {
  public cell: ICellRendererParams;
  constructor(
    private dialog: DialogService,
    public accountsService: AccountsService
  ) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }

  /**
   * Viewing dialog to Delete the sub-transaction.
   */
  deleteSubTransaction() {
    if (!this.accountsService.isAccountManager()) return;
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '40%',
        height: '40%',
        data: { title: 'sub-transaction', msg: 'delete-msg' },
      })
      .subscribe((result: string) => {
        if (result === 'delete') {
          this.accountsService
            .deleteSubTransaction(this.cell.data.id, this.cell.api.getDisplayedRowCount() == 1)
            .subscribe({
              next: res => {
                this.accountsService.amount = res.amount;
                this.accountsService.currentBalance = res.currentBalance;
                this.cell.api.setRowData(res.subTransactions);
                this.accountsService.subMeta.next(res.meta);
              },
            });
        }
      });
  }

  /**
   * Viewing dialog to Update the sub-transaction.
   */
  updateSubTransaction(): void {
    if (!this.accountsService.isAccountManager()) return;
    this.dialog
      .openDialog(AddTransactionDialogComponent, {
        height: '70vh',
        width: '40vw',
        data: { categories: this.accountsService.transactionCategories, transaction: this.cell.data, isMain: false },
      })
      .subscribe(newSubTransData => {
        if (newSubTransData)
          this.accountsService.updateSubTransaction(this.cell.data.id, newSubTransData).subscribe({
            next: res => {
              this.accountsService.amount = res.amount;
              this.accountsService.currentBalance = res.currentBalance;
              this.cell.api.setRowData(res.subTransactions);
            },
          });
      });
  }
}
