import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from '../../../../../../shared/services/dialog.service';
import { DeleteDialogComponent } from '../../../../../../shared/components/delete-dialog/delete-dialog.component';
import { M23ListsService } from 'src/app/modules/project-management/services/m23-lists.service';
import { CharterService } from 'src/app/modules/project-management/services/charter.service';
/**
 * A component contains action (delete) for `Company Closed projects List` row
 */
@Component({
  template: `
    <button mat-stroked-button color="red" (click)="deleteProject()">
      <mat-icon svgIcon="delete_bin"></mat-icon>
    </button>
  `,
  styles: [
    `
      .action-buttons {
        display: flex;
      }
    `,
  ],
})
export class ClosedProjectsListActionCell implements ICellRendererAngularComp {
  public cell: ICellRendererParams;

  constructor(
    private dialog: DialogService,
    public listsService: M23ListsService,
    public charterService: CharterService
  ) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    return false;
  }

  /**
   * A confirmation dialog for delete a project
   */
  deleteProject() {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '40%',
        height: '30%',
        data: { title: 'project', nameToDelete: this.cell.data.name, msg: 'delete-msg' },
      })
      .subscribe((result: string) => {
        if (result === 'delete') {
          this.listsService.deleteCustomerProject(this.cell.data.id).subscribe({
            next: () => {
              this.cell.api.applyTransaction({ remove: [this.cell.data] });
              this.cell.api.refreshCells({ force: true });
            },
          });
        }
      });
  }
}
