import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from '../../../../../../shared/services/dialog.service';
import { DeleteDialogComponent } from '../../../../../../shared/components/delete-dialog/delete-dialog.component';
import { M23ListsService } from 'src/app/modules/project-management/services/m23-lists.service';
import { availableRoutes } from 'src/app/core/constants/routes';
import { projectStatuses } from 'src/app/modules/project-management/shared/constants/project-statuses';
import { CharterService } from 'src/app/modules/project-management/services/charter.service';
/**
 * A component contains action (delete) for `Customer projects List` row
 */
@Component({
  template: `
    <button *ngIf="this.cell.data.project" mat-stroked-button color="red" (click)="deleteProject()">
      <mat-icon svgIcon="delete_bin"></mat-icon>
    </button>
  `,
})
export class CustomerProjectsListActionCell implements ICellRendererAngularComp {
  public cell: ICellRendererParams;
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsList;
  projectStatuses = projectStatuses;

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
   * A confirmation dialog for delete a customer project
   */
  deleteProject() {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '40%',
        height: '30%',
        data: { title: 'project', nameToDelete: this.cell.data.project.name, msg: 'delete-msg' },
      })
      .subscribe((result: string) => {
        if (result === 'delete') {
          this.listsService.deleteCustomerProject(this.cell.data.project.id).subscribe({
            next: () => {
              this.cell.api.applyTransaction({ update: [{ ...this.cell.data, project: null }] });
              this.cell.api.refreshCells({ force: true });
            },
          });
        }
      });
  }

  /** Change current status of customer project */
  changeProjectStatus(selectedStatus: string) {
    const index = this.projectStatuses.findIndex(status => {
      return status === selectedStatus;
    });
    if (index !== -1)
      this.listsService.changeProjectStatus(index + 1, this.cell.data.id).subscribe(res => {
        /** Canceled Project */
        if (res.data.status === 3) this.cell.api.applyTransaction({ remove: [res.data] });
        /** Completed Project */ else if (res.data.status === 4) this.cell.api.applyTransaction({ remove: [res.data] });
        else this.cell.api.applyTransaction({ update: [res.data] });
      });
  }
}
