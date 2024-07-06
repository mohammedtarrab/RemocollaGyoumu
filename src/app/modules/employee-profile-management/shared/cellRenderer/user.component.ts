import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { Component } from '@angular/core';
/** Ag-grid Cell for showing Employee profile Image */

@Component({
  selector: 'epm-user-name',
  /** isPinned means if the table pinned rows => !isPinned = Normal table rows without pinned ones */
  template: `
    <div class="user-cell" *ngIf="!this.cell?.data.isPinned">
      <mat-icon
        class="user-icon"
        svgIcon="admin_icon"
        *ngIf="!this.cell.data?.image && !this.cell.data?.personalDetail?.image"></mat-icon>
      <img
        class="user-icon"
        *ngIf="this.cell.data?.image && !this.cell.data?.personalDetail?.image"
        [src]="this.cell.data?.image"
        alt="" />
      <img
        class="user-icon"
        *ngIf="!this.cell.data?.image && this.cell.data?.personalDetail?.image"
        [src]="this.cell.data?.personalDetail?.image"
        alt="" />
      <span style="text-overflow:ellipsis;overflow:hidden">{{ this.cell?.data | nameJapan }}</span>
    </div>
  `,
  styles: [
    `
      .user-icon {
        background: transparent !important;
        height: 35px !important;
        width: 35px !important;
        min-width: 35px !important;
        min-height: 35px !important;
        border-radius: 50% !important ;
      }
      .user-cell {
        display: flex;
        gap: 0.5rem;
        align-items: center;
      }
    `,
  ],
})
export class userCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;

  constructor() {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
}
