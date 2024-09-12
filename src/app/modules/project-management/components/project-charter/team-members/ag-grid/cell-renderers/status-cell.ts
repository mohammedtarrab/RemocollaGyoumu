import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams, RowNode } from 'ag-grid-community';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { ChangeStatusMemberDialog } from 'src/app/modules/project-management/shared/dialogs/change-status-member/change-status-member.dialog';
import { CharterService } from 'src/app/modules/project-management/services/charter.service';
import { availableRoutes } from 'src/app/core/constants/routes';
@Component({
  selector: 'app-action-edit',
  template: `
    <mat-slide-toggle
      #template
      [disabled]="isProjectManager"
      [matTooltip]="isProjectManager ? (accessTranslation + '.cant-deActivate' | translate) : ''"
      [checked]="cell.data.status === 1"
      color="primary"
      (change)="changeStatus($event)"
      *ngIf="charterService.canChangeTeamMemberStatus && !charterService.isClosedProject">
    </mat-slide-toggle>

    <div *ngIf="!charterService.canChangeTeamMemberStatus || charterService.isClosedProject">
      <span *ngIf="status">
        {{ accessTranslation + '.active' | translate }}
      </span>
      <span *ngIf="!status">
        {{ accessTranslation + '.inactive' | translate }}
      </span>
    </div>
  `,
  styles: [
    `
      .status-cell {
        line-height: 0px;
        text-align: start;
        margin-left: 10px;
      }
    `,
  ],
})
export class StatusCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;
  status = false;
  havePermission = false;
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;
  projectManagerId: any;
  isProjectManager: boolean;

  constructor(
    private dialogService: DialogService,
    public charterService: CharterService
  ) {}

  changeStatus(event: MatSlideToggleChange) {
    const status = this.cell.data.status;
    if (typeof status === 'number') event.source.checked = status === 1 ? true : false;
    const row = this.cell.api.getDisplayedRowAtIndex(this.cell.rowIndex);
    if (event.source.checked) {
      this.deactivateTeamMember(event, row);
    } else {
      this.activateTeamMember(event, row);
    }
  }

  agInit(params: ICellRendererParams): void {
    this.cell = params;
    this.status = this.checkStatus() === 'active' ? true : false;
    this.projectManagerId = this.cell?.context.componentParent.projectManger?.id;
    this.isProjectManager = this.cell?.data?.id === this.projectManagerId;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }

  activateTeamMember(event: MatSlideToggleChange, row: RowNode<any>) {
    this.dialogService
      .openDialog(ChangeStatusMemberDialog, {
        width: '40%',
        height: '30%',
        data: { activate: false },
      })
      .subscribe(result => {
        if (result === 'activate') {
          this.charterService.changeTeamMemberStatus(this.cell.data.id, this.charterService.id, 1).subscribe({
            next: () => {
              event.source.checked = true;
              this.cell.data.status = 1;
            },
            error: () => {
              event.source.checked = false;
              this.cell.data.status = 2;
            },
          });
        }
      });
  }

  deactivateTeamMember(event: MatSlideToggleChange, row: RowNode<any>) {
    this.dialogService
      .openDialog(ChangeStatusMemberDialog, {
        width: '40%',
        height: '30%',
        data: { activate: true },
      })
      .subscribe(result => {
        if (result === 'deactivate')
          this.charterService.changeTeamMemberStatus(this.cell.data.id, this.charterService.id, 2).subscribe({
            next: () => {
              event.source.checked = false;
              this.cell.data.status = 2;
            },
            error: () => {
              event.source.checked = true;
              this.cell.data.status = 1;
            },
          });
      });
  }

  checkStatus(): 'active' | 'inactive' | '' {
    if (typeof this.cell.value !== 'number') return '';
    if (this.cell.value === 0) return 'inactive';
    if (this.cell.value === 1) return 'active';
    return '';
  }
}
