import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomersManagementService } from 'src/app/modules/customers-management/services/customers-management.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { CustomerDetailsDialog } from 'src/app/modules/customers-management/shared/dialogs/customer-details/customer-details.dialog';
/**
 * !NOT IMPLEMENTED.
 */
@Component({
  selector: 'edit-customer-cell',
  template: `
    <div class="d-flex">
      <button
        mat-stroked-button
        (click)="onEditRow()"
        color="yellow"
        class="edit-row-icon-cell"
        tooltip
        [tooltipContent]="'buttons.edit' | translate">
        <mat-icon svgIcon="edit_list"></mat-icon>
      </button>
      <button mat-stroked-button (click)="onDeleteRow()" color="yellow" class="edit-row-icon-cell">
        <mat-icon svgIcon="delete_bin"></mat-icon>
      </button>
    </div>
  `,
  styles: [``],
})
export class CustomerEditCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private customerService: CustomersManagementService,
    private dialog: DialogService
  ) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
    //  (this.cell);
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
  onEditRow() {
    this.dialog
      .openDialog(CustomerDetailsDialog, {
        width: '500px',
        height: '500px',
        data: { columns: this.cell.context.columns, customer: this.cell.data, editMode: true },
      })
      .subscribe(res => {
        if (res) {
          this.cell.node.setData(res);
        }
      });
  }
  onDeleteRow() {}
}
