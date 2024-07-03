import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams, RowNode } from 'ag-grid-community';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { ChangeStatusMemberDialog } from 'src/app/modules/project-management/shared/dialogs/change-status-member/change-status-member.dialog';
import { CharterService } from 'src/app/modules/project-management/services/charter.service';
/**
 * Angular component representing a status cell with MatSlideToggle for changing the member's status.
 */
@Component({
  template: `<div *ngIf="!addNewProject" class="status-cell">
      <mat-slide-toggle
        *ngIf="!cell.context.componentParent.closedProject"
        [matTooltip]="'tooltip.change-tecris-status' | translate"
        [checked]="cell.data.tecris === 1"
        color="primary"
        (change)="changeTecrisStatus($event)"></mat-slide-toggle>
      <mat-slide-toggle
        *ngIf="cell.context.componentParent.closedProject"
        [matTooltip]="'tooltip.project-closed' | translate"
        [checked]="cell.data.tecris === 1"
        color="primary"
        [disabled]="true"></mat-slide-toggle>
    </div>
    <div *ngIf="addNewProject" class="status-cell">
      <mat-slide-toggle
        *ngIf="!cell.context.componentParent.closedProject"
        (change)="changeTecrisStatusAdd($event)"
        [matTooltip]="'tooltip.change-tecris-status' | translate"
        [checked]="cell.data.tecris === true"
        color="primary"></mat-slide-toggle>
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
export class TecrisCell implements ICellRendererAngularComp {
  /**
   * Reference to the current cell parameters.
   * @type {ICellRendererParams}
   */
  public cell: ICellRendererParams;
  protected addNewProject: boolean;
  tecris: any;

  /**
   * Translation key for access.
   * @type {string}
   */
  constructor(
    private dialogService: DialogService,
    public charterService: CharterService
  ) {}

  /**
   * Handles the change event for the MatSlideToggle to change the member's status.
   * @param {MatSlideToggleChange} event - MatSlideToggleChange event.
   */
  changeTecrisStatus(event: MatSlideToggleChange) {
    const status = this.cell?.data?.tecris;
    if (typeof status === 'number') (event.source.checked = status === 1) ? true : false;
    const row = this.cell?.api.getDisplayedRowAtIndex(this.cell?.rowIndex);
    if (event.source.checked) {
      this.deactivateTecris(event, row);
    } else {
      this.activateTecris(event, row);
    }
  }
  changeTecrisStatusAdd(event: MatSlideToggleChange) {
    this.cell.data.tecris = event.checked;
  }
  /**
   * Lifecycle hook: Called after the component is initialized.
   * @param {ICellRendererParams} params - Cell renderer parameters.
   */
  agInit(params: ICellRendererParams): void {
    this.cell = params;
    this.addNewProject = this.cell?.context.componentParent.addNewProject;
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
  activateTecris(event: MatSlideToggleChange, row: RowNode<any>) {
    this.dialogService
      .openDialog(ChangeStatusMemberDialog, {
        width: '40%',
        height: '30%',
        data: { activate: false, tecris: true },
      })
      .subscribe(result => {
        if (result === 'save') {
          this.charterService.changeTecrisStatus(this.cell.data.id, this.charterService.id, 1).subscribe({
            next: () => {
              event.source.checked = true;
              this.cell.data.tecris = 1;
            },
            error: () => {
              event.source.checked = false;
              this.cell.data.tecris = 0;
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
  deactivateTecris(event: MatSlideToggleChange, row: RowNode<any>) {
    this.dialogService
      .openDialog(ChangeStatusMemberDialog, {
        width: '40%',
        height: '30%',
        data: { activate: true, tecris: true },
      })
      .subscribe(result => {
        if (result === 'save')
          this.charterService.changeTecrisStatus(this.cell.data.id, this.charterService.id, 0).subscribe({
            next: () => {
              event.source.checked = false;
              this.cell.data.tecris = 0;
            },
            error: () => {
              event.source.checked = true;
              this.cell.data.tecris = 1;
            },
          });
      });
  }
}
