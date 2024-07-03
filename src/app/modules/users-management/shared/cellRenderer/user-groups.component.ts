import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { Component } from '@angular/core';
import { ViewGroupsComponent } from '../../components/users-list/dialogs/view-groups/view-groups.component';
import { DialogService } from 'src/app/shared/services/dialog.service';

@Component({
  selector: 'app-user-groups',
  template: `
    <div class="d-flex">
      <mat-chip-list cdkDropList cdkDropListOrientation="horizontal" class="only-read-chips">
        <mat-chip
          *ngFor="let group of cell.value; let i = index"
          class="chips-box"
          [style.backgroundColor]="group.color"
          selected>
          {{ group.name }}
        </mat-chip>
        <span class="groups-number" *ngIf="cell.value?.length !== 0">
          {{ '(' + cell.value?.length + ')' }}
        </span>
        <mat-icon *ngIf="cell.value?.length > 0" svgIcon="eye" (click)="openGroupsDialog()"></mat-icon>
      </mat-chip-list>
    </div>
  `,
  styles: [
    `
      .chips-box {
        width: 100px;
        text-overflow: ellipsis !important;
        display: block;
        overflow: hidden;
        white-space: nowrap;
        line-height: 1;
      }
      ::ng-deep {
        .ag-cell-wrapper,
        .only-read-chips {
          width: 100% !important;
        }
        .only-read-chips {
          position: relative !important;
          .mat-icon {
            position: absolute !important;
            right: 5px;
            visibility: hidden;
          }
          &:hover .mat-icon {
            visibility: visible;
          }
          &:hover .groups-number {
            visibility: hidden;
          }
        }
        .groups-number {
          position: absolute !important;
          font-size: 10px;
          right: 5px;
        }
      }
    `,
  ],
})
export class UserGroupsCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;

  constructor(private dialog: DialogService) {}
  groups = [];
  index = 0;
  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
  openGroupsDialog() {
    this.dialog.openDialog(ViewGroupsComponent, {
      size: 'm',
      data: this.cell.data,
    });
  }
}
