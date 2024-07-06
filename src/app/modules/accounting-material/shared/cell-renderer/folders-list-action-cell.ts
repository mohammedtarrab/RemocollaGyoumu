import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { CreateFolderDialogComponent } from '../dialogs/create-folder-dialog/create-folder-dialog.component';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { FoldersListService } from '../../services/folders-list.service';
/** Cell for viewing row more actions like export Edit and Delete in Folders List  */

@Component({
  template: ` <div class="action-buttons">
    <button mat-stroked-button color="yellow" (click)="edit()" tooltip [tooltipContent]="'buttons.edit' | translate">
      <mat-icon svgIcon="edit_list"></mat-icon>
    </button>
    <button mat-stroked-button color="red" (click)="delete()">
      <mat-icon svgIcon="delete_bin"></mat-icon>
    </button>
  </div>`,
  styles: [
    `
      .confirm {
        background-color: var(--white) !important;
      }
    `,
  ],
})
export class FolderListActionCell implements ICellRendererAngularComp {
  accessTranslation = availableRoutes.overtimeManagement + '.' + availableRoutes.overtimeList;
  id: number;
  data;
  params: ICellRendererParams;
  constructor(
    private dialog: DialogService,
    private foldersListService: FoldersListService
  ) {}

  agInit(params: ICellRendererParams): void {
    this.data = params.data;
    this.id = params.data.id;
    this.params = params;
  }

  refresh(params: ICellRendererParams): boolean {
    return false;
  }

  /**
   * this method is responsible for updating the folder by opening edit dialog
   */
  public edit() {
    this.dialog
      .openDialog(CreateFolderDialogComponent, {
        size: 'l',
        data: {
          editMode: true,
          formData: this.params.data,
        },
      })
      .subscribe(data => {
        if (data) {
          this.foldersListService.updateFolder(data.id, data).subscribe({
            next: res => {
              this.params.api.applyTransaction({
                update: [res.data],
              });
            },
            error: error => {},
          });
        }
      });
  }

  public delete(): void {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        size: 's',
        data: {
          title: 'folder',
          nameToDelete: this.params.data.title,
          msg: 'delete-msg',
        },
      })
      .subscribe(data => {
        if (data) {
          this.foldersListService.deleteFolder(this.params.data.id).subscribe(res => {
            this.params.api.applyTransaction({ remove: this.params.api.getSelectedRows() });
          });
        }
      });
  }
}
