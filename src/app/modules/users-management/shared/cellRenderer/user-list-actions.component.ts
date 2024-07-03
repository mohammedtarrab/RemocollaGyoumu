import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DeleteDialogComponent } from '../dialogs/delete-user/delete-dialog.component';
/**
 * This component is responsible for showing the action buttons on the Users list rows.
 */
@Component({
  selector: 'app-user-list-actions',
  template: `
    <span class="action-buttons">
      <button
        mat-stroked-button
        (click)="opeEditPage()"
        color="yellow"
        [matTooltip]="cell.data.frozen ? (accessTranslation + '.edit-inactive-user-msg' | translate) : ''">
        <mat-icon svgIcon="edit_list"></mat-icon>
      </button>
      <button mat-stroked-button color="red" (click)="openDeleteDialog()">
        <mat-icon svgIcon="delete_bin" class="delete"></mat-icon>
      </button>
    </span>
  `,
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
export class UserListActionsComponent implements OnInit, ICellRendererAngularComp {
  accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.usersList;
  public cell?: ICellRendererParams;

  constructor(
    private dialog: DialogService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {}

  agInit(params: ICellRendererParams<any, any>): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    return false;
  }

  openDeleteDialog() {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '30%',
        height: '30%',
        data: { name: 'users-list', data: this.cell.data, justify: true },
      })
      .subscribe((result: string) => {
        if (result === 'delete') {
          this.cell.api.applyTransaction({ remove: [{ id: this.cell.data.id }] });
        }
      });
  }
  /**
   * @returns Nothing when you trying to delete a deactivated user.
   */
  opeEditPage() {
    if (this.cell.data.frozen) return;
    this.router.navigate([`edit`, this.cell.data.id], { relativeTo: this.route });
  }
}
