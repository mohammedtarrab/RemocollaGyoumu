import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AddCategoryDialogComponent } from 'src/app/modules/accounts-management/shared/add-category-dialog/add-category-dialog.component';
import { AccountsService } from 'src/app/modules/accounts-management/services/accounts.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
/**
 * Angular component for rendering actions in the category grid.
 * This component is used as a cell renderer in the ag-Grid for category-related actions.
 */
@Component({
  template: `
    <div class="action-buttons">
      <button
        mat-stroked-button
        color="yellow"
        (click)="updateCategory()"
        tooltip
        [tooltipContent]="'buttons.edit' | translate">
        <mat-icon svgIcon="edit_list"></mat-icon>
      </button>
      <button mat-stroked-button color="red" (click)="deleteCategory()">
        <mat-icon svgIcon="delete_bin" class="delete"></mat-icon>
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
export class CategoryActionCell implements ICellRendererAngularComp {
  public cell: ICellRendererParams;

  constructor(
    private dialog: DialogService,
    private accountsService: AccountsService
  ) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    return true;
  }

  /**
   * Opens the dialog for updating the category.
   */
  updateCategory() {
    this.dialog
      .openDialog(AddCategoryDialogComponent, {
        height: '50vh',
        width: '25vw',
        data: this.cell.data,
      })
      .subscribe(data => {
        if (data) {
          this.accountsService.updateCategory(data.id, data).subscribe(res => {
            this.cell.api.applyTransaction({ update: [res.data] });
            this.cell.api.redrawRows();
          });
        }
      });
  }

  /**
   * Opens the dialog for deleting the category.
   */
  deleteCategory() {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '500px',
        height: '250px',
        panelClass: 'delete-dialog-custom',
        data: { title: 'category', nameToDelete: this.cell.data.name, msg: 'delete-msg' },
      })
      .subscribe(data => {
        if (data === 'delete') {
          this.accountsService
            .deleteCategory(this.cell.data.id)
            .subscribe(res => this.cell.api.applyTransaction({ remove: [this.cell.data] }));
        }
      });
  }
}
