import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams, RowNode } from 'ag-grid-community';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { ChangeStatusMemberDialog } from 'src/app/modules/project-management/shared/dialogs/change-status-member/change-status-member.dialog';
import { CharterService } from 'src/app/modules/project-management/services/charter.service';
import { availableRoutes } from 'src/app/core/constants/routes';

/**
 * Angular component representing a status cell with MatSlideToggle for changing the member's status.
 */
@Component({
  selector: 'app-action-edit',
  template: `<div class="status-cell">
    <mat-slide-toggle
      *ngIf="!cell.context.componentParent.closedProject"
      [matTooltip]="'tooltip.change-member-status' | translate"
      [checked]="cell.data.status === 1||cell.data.status === true"
      color="primary"
      (change)="changeStatus($event)"></mat-slide-toggle>
    <mat-slide-toggle
      *ngIf="cell.context.componentParent.closedProject"
      [matTooltip]="'tooltip.project-closed' | translate"
      [checked]="cell.data.status === 1||cell.data.status === true"
      color="primary"
      [disabled]="true"></mat-slide-toggle>
  </div> `,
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
export class M23StatusCell implements ICellRendererAngularComp {
  /**
   * Reference to the current cell parameters.
   * @type {ICellRendererParams}
   */
  public cell?: ICellRendererParams;

  /**
   * Translation key for access.
   * @type {string}
   */
  public accessTranslate = availableRoutes.projectManagement + '.' + availableRoutes.closedProjectsList;

  constructor(
    private dialogService: DialogService,
    public charterService: CharterService
  ) {}

  /**
   * Handles the change event for the MatSlideToggle to change the member's status.
   * @param {MatSlideToggleChange} event - MatSlideToggleChange event.
   */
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

  /**
   * Lifecycle hook: Called after the component is initialized.
   * @param {ICellRendererParams} params - Cell renderer parameters.
   */
  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  /**
   * Lifecycle hook: Called to refresh the cell.
   * @param {ICellRendererParams} params - Cell renderer parameters.
   * @returns {boolean}
   */
  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }

  /**
   * Activates a team member and updates the status accordingly.
   * @param {MatSlideToggleChange} event - MatSlideToggleChange event.
   * @param {RowNode<any>} row - RowNode representing the row.
   */
  activateTeamMember(event: MatSlideToggleChange, row: RowNode<any>) {
    this.dialogService
      .openDialog(ChangeStatusMemberDialog, {
        width: '40%',
        height: '30%',
        data: { activate: false, tecris: false },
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
              this.cell.data.status = 0;
            },
          });
        }
      });
  }

  /**
   * Deactivates a team member and updates the status accordingly.
   * @param {MatSlideToggleChange} event - MatSlideToggleChange event.
   * @param {RowNode<any>} row - RowNode representing the row.
   */
  deactivateTeamMember(event: MatSlideToggleChange, row: RowNode<any>) {
    this.dialogService
      .openDialog(ChangeStatusMemberDialog, {
        width: '40%',
        height: '30%',
        data: { activate: true, tecris: false },
      })
      .subscribe(result => {
        if (result === 'deactivate')
          this.charterService.changeTeamMemberStatus(this.cell.data.id, this.charterService.id, 2).subscribe({
            next: () => {
              event.source.checked = false;
              this.cell.data.status = 0;
            },
            error: () => {
              event.source.checked = true;
              this.cell.data.status = 1;
            },
          });
      });
  }
}
