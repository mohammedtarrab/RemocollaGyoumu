import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { FlagsDialogComponent } from 'src/app/modules/accounts-management/shared/flags-dialog/flags-dialog.component';
import { AccountsService } from 'src/app/modules/accounts-management/services/accounts.service';
/**
 * Custom cell renderer for displaying and changing transaction status flags of transactions in an ag-Grid.
 * This component implements the `ICellRendererAngularComp` interface from ag-Grid.
 */
@Component({
  template: ` <span
    (click)="changeStatus()"
    matTooltipPosition="above"
    [matTooltip]="!accountsService.isTaxAccountant() ? ('permission-needed' | translate) : null"
    [ngClass]="{ 'custom-disabled-button': !accountsService.isTaxAccountant() }">
    <mat-icon *ngIf="cell.value === null" svgIcon="gray_flag_icon"></mat-icon>
    <mat-icon *ngIf="cell.value === 1" svgIcon="green_flag_icon"></mat-icon>
    <mat-icon *ngIf="cell.value === 2" svgIcon="yellow_flag_icon"></mat-icon>
    <mat-icon *ngIf="cell.value === 3" svgIcon="red_flag_icon"></mat-icon>
  </span>`,
  styles: [
    `
      .mat-icon {
        scale: 1.2;
      }
    `,
  ],
})
export class FlagCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;

  constructor(
    private dialog: DialogService,
    public accountsService: AccountsService
  ) {}

  /**
   * Opens a dialog to change the Transaction status when the flag is clicked.
   * Only available to users with Tax accountant role.
   */
  changeStatus() {
    if (!this.accountsService.isTaxAccountant()) return;
    this.dialog
      .openDialog(FlagsDialogComponent, {
        height: '45vh',
        width: '20vw',
        data: this.cell.value,
      })
      .subscribe(transactionsStatus => {
        if (typeof transactionsStatus === 'string') {
          const id = this.cell.data.id;
          const status =
            transactionsStatus === 'approved'
              ? 1
              : transactionsStatus === 'underInspection'
                ? 2
                : transactionsStatus === 'rejected'
                  ? 3
                  : null;
          this.accountsService.changeTransactionStatus(id, status).subscribe(() => (this.cell.value = status));
        }
      });
  }

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
}
