import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { ActivatedRoute, Router } from '@angular/router';
import { DeleteDialogComponent } from '../../../shared/dialogs/delete-user/delete-dialog.component';
import { availableRoutes } from 'src/app/core/constants/routes';
/**
 * Angular component representing the cell action buttons for a group in Ag-Grid.
 */
@Component({
  selector: 'app-action-edit',
  template: ` <span class="action-buttons ">
    <button
      mat-stroked-button
      (click)="openEdit()"
      color="yellow"
      [matTooltip]="cell.data.frozen ? (accessTranslation + '.edit-inactive-group-msg' | translate) : ''">
      <mat-icon svgIcon="edit_list"></mat-icon>
    </button>

    <button mat-stroked-button color="red" (click)="onDeleteGroup()">
      <mat-icon svgIcon="delete_bin" class="delete"></mat-icon>
    </button>
  </span>`,
  styles: [
    `
      .mat-stroked-button.mat-yellow {
        margin-right: 5px;
      }
      .action-buttons {
        display: flex !important;
        align-items: center;
        justify-content: center;
      }
    `,
  ],
})
export class GroupCellAction implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;
  public data;
  public inlineMode: boolean = false;
  public currentId: number;
  constructor(
    private dialogService: DialogService,
    private router: Router,
    private route: ActivatedRoute
  ) {}
  accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.groupList;
  agInit(params: ICellRendererParams): void {
    this.cell = params;
    this.data = params.data;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;

    return true;
  }
  openEdit() {
    if (this.cell.data.frozen) return;
    this.router.navigate([`edit`, this.data.id], { relativeTo: this.route });
  }
  onDeleteGroup() {
    let selectedNode = this.cell.node;
    let selectedGroup = selectedNode.data;
    this.dialogService
      .openDialog(DeleteDialogComponent, {
        width: '35%',
        height: '35%',
        data: { name: 'groups-list', data: this.cell.data, justify: true },
      })
      .subscribe((result: string) => {
        if (result === 'delete') {
          this.cell.api.applyTransaction({ remove: [{ id: selectedGroup.id }] });
        }
      });
  }
}
