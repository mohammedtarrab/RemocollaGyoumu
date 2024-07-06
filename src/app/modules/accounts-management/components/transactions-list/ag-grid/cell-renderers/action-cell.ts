import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AddTransactionDialogComponent } from 'src/app/modules/accounts-management/shared/add-transaction-dialog/add-transaction-dialog.component';
import { AccountsService } from 'src/app/modules/accounts-management/services/accounts.service';
import { ActivatedRoute } from '@angular/router';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
/**
 * Angular component representing custom action buttons for main transaction cells in Ag-Grid.
 * This component implements the ICellRendererAngularComp interface to customize the Ag-Grid cell renderer behavior.
 */
@Component({
  template: `
    <div class="action-buttons">
      <button
        mat-stroked-button
        color="yellow"
        (click)="updateTransaction()"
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
        (click)="deleteTransaction()"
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
export class TransactionsActionCell implements ICellRendererAngularComp {
  public cell: ICellRendererParams;
  /**
   * Transaction ID associated with the cell.
   * @type {number}
   */
  transactionId: number;
  constructor(
    private dialog: DialogService,
    public accountsService: AccountsService,
    private activatedRoute: ActivatedRoute
  ) {
    this.transactionId = +this.activatedRoute.snapshot.params['id'];
  }

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }

  /**
   * Opens a dialog to Update the main transaction.
   */
  updateTransaction(): void {
    if (!this.accountsService.isAccountManager()) return;
    this.dialog
      .openDialog(AddTransactionDialogComponent, {
        height: '70vh',
        width: '40vw',
        data: { categories: this.accountsService.transactionCategories, transaction: this.cell.data, isMain: true },
      })
      .subscribe(updatedMainTransData => {
        if (updatedMainTransData)
          this.accountsService.updateMainTransaction(this.cell.data.id, updatedMainTransData).subscribe({
            next: res => {
              this.cell.api.setRowData(res.mainTransaction);
              this.cell.api.redrawRows();
              this.cell.api.refreshCells({ force: true });
            },
          });
      });
  }

  /**
   * Opens a dialog to Delete the main transaction.
   */
  deleteTransaction() {
    if (!this.accountsService.isAccountManager()) return;
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '40%',
        height: '40%',
        data: { title: 'main-transaction', msg: 'delete-msg' },
      })
      .subscribe((result: string) => {
        if (result === 'delete') {
          this.accountsService
            .deleteTransaction(this.cell.data.id, this.cell.api.getDisplayedRowCount() == 1)
            .subscribe({
              next: res => {
                this.accountsService.mainMeta.next(res.meta);
                this.cell.api.setRowData(res.mainTransaction);
              },
            });
        }
      });
  }
}
