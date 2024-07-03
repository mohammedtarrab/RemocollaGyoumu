import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from '../../../../../../shared/services/dialog.service';
import { AccountsService } from '../../../../services/accounts.service';
import { DeleteDialogComponent } from '../../../../../../shared/components/delete-dialog/delete-dialog.component';
/**
 * Angular component for rendering action buttons in the Ag-Grid for accounts.
 */
@Component({
  template: `
    <div class="action-buttons">
      <button
        mat-stroked-button
        color="red"
        (click)="deleteAccount()"
        matTooltipPosition="above"
        [matTooltip]="!accountsService.isAccountDirector() ? ('permission-needed' | translate) : null"
        [ngClass]="{ 'custom-disabled-button': !accountsService.isAccountDirector() }">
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
export class AccountActionCell implements ICellRendererAngularComp {
  public cell: ICellRendererParams;
  /**
   * Transaction ID for the current cell.
   * @type {number}
   */
  transId: number;

  constructor(
    private dialog: DialogService,
    public accountsService: AccountsService
  ) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    return false;
  }

  /**
   * Deletes the subtransaction for the current cell after opening a confirmation dialog first.
   */
  deleteAccount() {
    if (!this.accountsService.isAccountDirector()) return;
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '40%',
        height: '40%',
        data: { title: 'account', nameToDelete: this.cell.data.accountName, msg: 'delete-msg' },
      })
      .subscribe((result: string) => {
        if (result === 'delete') {
          this.accountsService.deleteAccount(this.cell.data.id).subscribe({
            next: () => {
              this.cell.api.applyTransaction({ remove: [this.cell.data] });
            },
          });
        }
      });
  }
}
