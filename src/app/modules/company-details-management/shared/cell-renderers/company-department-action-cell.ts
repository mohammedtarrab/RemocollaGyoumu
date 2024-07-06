import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { EditCompanyDepartmentComponent } from '../dialogs/edit-company-department/edit-company-department.component';
import { CompanyDepartmentService } from '../../services/company-department.service';

/**
 * Angular component for rendering action buttons in an Ag-Grid cell for company department operations.
 */
@Component({
  template: `
    <div class="action-buttons">
      <button mat-stroked-button color="yellow" (click)="onEdit()">
        <mat-icon svgIcon="edit_list"></mat-icon>
      </button>
      <button mat-stroked-button color="red" (click)="onDelete()">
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
export class CompanyDepartmentActionCell implements ICellRendererAngularComp {
  /**
   * Indicates whether the cell is in edit mode.
   * @type {boolean}
   */
  public editMode: boolean = false;

  /**
   * Data associated with the cell.
   * @type {*}
   */
  private data: any;

  /**
   * Parameters passed to the cell renderer.
   * @type {*}
   */
  private params;

  constructor(
    private dialog: DialogService,
    private companyDepartmentService: CompanyDepartmentService
  ) {}

  agInit(params: ICellRendererParams): void {
    this.data = params.data;
    this.params = params;
  }

  refresh(params: ICellRendererParams): boolean {
    return false;
  }

  /**
   * Handles the delete action for the company department.
   */
  onDelete() {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '500px',
        data: { nameToDelete: this.data.name, title: 'department', msg: 'delete-msg' },
      })
      .subscribe(res => {
        if (res) {
          this.companyDepartmentService.deleteDepartment(this.params.data.id).subscribe(res => {
            this.params.api.applyTransaction({ remove: this.params.api.getSelectedRows() });
          });
        }
      });
  }

  /**
   * Handles the edit action for the company department details.
   */
  onEdit(): void {
    this.dialog
      .openDialog(EditCompanyDepartmentComponent, {
        width: '500px',
        height: '240px',
        data: { name: this.data.name, color: this.data.color },
        panelClass: 'edit-department-dialog',
      })
      .subscribe(data => {
        if (data) {
          this.companyDepartmentService.editDepartment(this.params.data.id, data).subscribe({
            next: res => {
              this.params.api.applyTransaction({
                update: [{ ...this.params.data, name: res.data.name, color: res.data.color }],
              });
            },
          });
        }
      });
  }
}
