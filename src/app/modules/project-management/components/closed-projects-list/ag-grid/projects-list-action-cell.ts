import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { M23ListsService } from 'src/app/modules/project-management/services/m23-lists.service';
import { availableRoutes } from 'src/app/core/constants/routes';
import { projectStatuses } from 'src/app/modules/project-management/shared/constants/project-statuses';
import { CharterService } from 'src/app/modules/project-management/services/charter.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';

@Component({
  template: `
    <div class="action-buttons">
      <button
        mat-icon-button
        [matMenuTriggerFor]="menu"
        *ngIf="cell?.data?.canDeleteProject || cell?.data?.canChangeProjectStatus">
        <mat-icon class="more-menu-custom">more_vert</mat-icon>
      </button>

      <mat-menu #menu="matMenu">
        <button mat-menu-item [matMenuTriggerFor]="status" *ngIf="cell?.data?.canChangeProjectStatus">
          <span>{{ accessTranslation + '.change-status' | translate }}</span>
        </button>
      </mat-menu>
    </div>
    <mat-menu #status="matMenu">
      <ng-container *ngFor="let status of projectStatuses; let i = index">
        <button
          mat-menu-item
          (click)="changeProjectStatus(status)"
          class="{{ status.id == cell.data['status'] ? 'selected' : '' }} project-status">
          <mat-icon
            [svgIcon]="status.icon"
            [style]="
              status.id == cell.data['status']
                ? 'color: var(--primaryColor) !important; scale: 1.5'
                : 'color: var(--accentColor) !important;scale: 1.5'
            "
            color="accent"></mat-icon>
          {{ accessTranslation + '.' + status.name | translate }}
        </button>
      </ng-container>
    </mat-menu>
  `,
  styles: [
    `
      .action-buttons {
        display: flex;
      }
      .selected {
        background-color: rgba(0, 0, 0, 0.12) !important;
        color: var(--primaryColor) !important;
        mat-icon {
          color: var(--primaryColor) !important;
        }
      }
      .project-status {
        display: flex;
        align-items: center;
      }
    `,
  ],
})
export class ClosedProjectsListActionCell implements ICellRendererAngularComp {
  public cell: ICellRendererParams;
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsList;
  transId: number;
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

  deleteProject() {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '40%',
        height: '40%',
        data: { title: 'project', nameToDelete: this.cell.data.name, msg: 'delete-msg' },
      })
      .subscribe((result: string) => {
        if (result === 'delete') {
          this.listsService.deleteProject(this.cell.data.id).subscribe({
            next: () => {
              this.cell.api.applyTransaction({ remove: [this.cell.data] });
            },
          });
        }
      });
  }

  changeProjectStatus(selectedStatus) {
    const index = this.projectStatuses.findIndex(status => {
      return status.id === selectedStatus.id;
    });
    if (index !== -1)
      this.listsService.changeProjectStatus(index + 1, this.cell.data.id).subscribe(res => {
        let data = { ...this.cell.data, status: res.data.status };
        if (res.data.status === 1 || res.data.status === 2) this.cell.api.applyTransaction({ remove: [data] });
        else this.cell.api.applyTransaction({ update: [data] });
        this.cell.api.refreshCells({ force: true });
      });
  }
}
