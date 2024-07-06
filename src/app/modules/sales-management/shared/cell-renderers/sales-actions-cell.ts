import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { SalesManagementService } from '../../services/sales-management.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
/**
 * Angular component for rendering action buttons [delete] in an ag-Grid cell for sales data.
 */
@Component({
  selector: 'app-sales-actions-cell',
  template: `
    <div class="action-buttons">
      <button mat-stroked-button color="red" (click)="delete()">
        <mat-icon svgIcon="delete_bin" class="delete"></mat-icon>
      </button>
    </div>
  `,
  styles: [],
})
export class SalesActionsCell implements ICellRendererAngularComp {
  id: number;
  data;
  params: ICellRendererParams;

  constructor(
    private salesManagementService: SalesManagementService,
    private dialog: DialogService
  ) {}

  agInit(params: ICellRendererParams<any, any>): void {
    this.data = params.data;
    this.id = params.data.id;
    this.params = params;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    this.id = params.data.id;
    return true;
  }

  /**
   * Deletes the sale item after confirming with a dialog.
   */
  delete() {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '30vw',
        height: '30vh',
        data: {
          title: 'sale',
          nameToDelete: this.data.saleName,
          msg: 'delete-msg',
        },
      })
      .subscribe(data => {
        if (data) {
          this.salesManagementService.deleteSale(this.id).subscribe({
            next: res => {
              this.params.api.applyTransaction({ remove: this.params.api.getSelectedRows() });
              this.params.api.refreshCells({ force: true });
            },
          });
        }
      });
  }
}
