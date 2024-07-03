import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { ChangeStatusComponent } from '../dialogs/change-status/change-status.component';
import { UsersManagementService } from '../../users-management.service';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-action-edit',
  template: `<div class="status-cell">
    <mat-slide-toggle [checked]="!cell.data.frozen" color="primary" (change)="changeStatus($event)"></mat-slide-toggle>
  </div>`,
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
  public inlineMode: boolean = false;
  public currentId: number;
  userTranslation = availableRoutes.usersManagement + '.' + availableRoutes.usersList;
  groupTranslation = availableRoutes.usersManagement + '.' + availableRoutes.groupList;

  constructor(
    private dialogService: DialogService,
    private usersManagementService: UsersManagementService,
    private dialog: MatDialog
  ) {}

  changeStatus(event: MatSlideToggleChange) {
    const row = this.cell.api.getRowNode(this.cell.data.id);
    event.source.checked = !this.cell.data.frozen;
    if (!this.cell.data.frozen) {
      this.dialogService
        .openDialog(ChangeStatusComponent, {
          width: '30%',
          height: '30%',
          data: { event, row, data: this.cell, group: this.cell.data.email ? false : true },
        })
        .subscribe(result => {
          if (result === 'user') this.deactivateUser(event);
          else if (result === 'group') this.deactivateGroup(event);
        });
    } else {
      this.cell.data.email ? this.activateUser(event) : this.activateGroup(event);
    }
  }

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
  /**
   * This is for activate the user status then changing the row opacity into "0.6" if the user deactivate else it will be "1.0" (This is done in AgGrid parent component).
   */
  activateUser(event: MatSlideToggleChange) {
    const data = this.cell.data;
    let row = this.cell.node;
    this.usersManagementService.activateUser(data.id).subscribe({
      next: () => {
        event.source.checked = true;
        data.frozen = false;
        this.cell.node.setData({ ...data });
        row = this.cell.node;
        this.cell.api.redrawRows({ rowNodes: [row] });
        this.dialog.closeAll();
      },
      error: () => {
        event.source.checked = false;
      },
    });
  }

  /**
   * This is for activate the group status then changing the row opacity into "0.6" if the user deactivate else it will be "1.0" (This is done in AgGrid parent component).
   */
  activateGroup(event: MatSlideToggleChange) {
    const data = this.cell.data;
    let row = this.cell.node;
    this.usersManagementService.activateGroup(data.id).subscribe({
      next: () => {
        event.source.checked = true;
        data.frozen = false;
        this.cell.node.setData({ ...data });
        row = this.cell.node;
        this.cell.api.redrawRows({ rowNodes: [row] });
        this.dialog.closeAll();
      },
      error: () => {
        event.source.checked = false;
      },
    });
  }
  /**
   * This is for deactivate the user status then changing the row opacity into "0.6" if the user deactivate else it will be "1.0" (This is done in AgGrid parent component).
   */
  deactivateUser(event: MatSlideToggleChange) {
    const data = this.cell.data;
    let row = this.cell.node;
    this.usersManagementService.deactivateUser(data.id).subscribe({
      next: () => {
        event.source.checked = false;
        data.frozen = true;
        this.cell.node.setData({ ...data });
        row = this.cell.node;
        this.cell.api.redrawRows({ rowNodes: [row] });
      },
      error: () => {
        event.source.checked = true;
      },
    });
  }
  /**
   * This is for activate the user status then changing the row opacity into "0.6" if the user deactivate else it will be "1.0" (This is done in AgGrid parent component).
   */
  deactivateGroup(event: MatSlideToggleChange) {
    const data = this.cell.data;
    let row = this.cell.node;
    this.usersManagementService.deactivateGroup(data.id).subscribe({
      next: () => {
        event.source.checked = false;
        data.frozen = true;
        this.cell.node.setData({ ...data });
        row = this.cell.node;
        this.cell.api.redrawRows({ rowNodes: [row] });
      },
      error: () => {
        event.source.checked = true;
      },
    });
  }
}
