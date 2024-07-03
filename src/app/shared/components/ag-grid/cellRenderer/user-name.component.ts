import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { Component } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
/** Shared cell for viewing employee name with his profile image if existed */

@Component({
  selector: 'app-user-name',
  template: `
    <div class="user-cell" *ngIf="!isPinned">
      <mat-icon
        class="user-icon"
        svgIcon="admin_icon"
        *ngIf="
          !this.cell.data?.personalDetail?.image && !this.cell.data?.image && !this.cell.data?.employee?.image
        "></mat-icon>
      <img
        class="user-icon"
        *ngIf="this.cell.data?.personalDetail?.image || this.cell.data?.image || this.cell.data?.employee?.image"
        [src]="this.cell.data?.image || this.cell.data?.personalDetail?.image || this.cell.data?.employee?.image" />
      <span class="user-name" *ngIf="this.cell?.data?.employee">
        {{ this.cell?.data?.employee | nameJapan }}
      </span>
      <span class="user-name" *ngIf="!this.cell?.data?.employee">
        {{ this.cell?.data | nameJapan }}
      </span>
    </div>
    <div class="user-cell" *ngIf="isPinned">
      {{ this.accessTranslation + '.total' | translate }}
    </div>
  `,
  styles: [
    `
      .user-icon {
        background: transparent !important;
        height: 30px !important;
        min-height: 30px !important;
        width: 30px !important;
        min-width: 30px !important;
        max-width: 30px !important;
        border-radius: 50% !important ;
      }
      .user-cell {
        display: flex;
        gap: 0.5rem;
        align-items: center;
      }
      .user-name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `,
  ],
})
export class UserNameCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;
  public isPinned = false;
  public accessTranslation = availableRoutes.employeeTimeManagement + '.' + availableRoutes.weekReports;

  constructor() {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
    this.isPinned = params.node.isRowPinned();
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    this.isPinned = params.node.isRowPinned();
    return true;
  }
}
