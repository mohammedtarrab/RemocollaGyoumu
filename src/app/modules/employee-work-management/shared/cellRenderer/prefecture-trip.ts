import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { Component } from '@angular/core';
@Component({
  selector: 'app-prefecture-trip',
  template: `
    <!-- Display user status icons -->
    <!-- 'number' ? '-' : params.value -->
    <div *ngIf="!notFound() && !params?.node.rowPinned">
      <mat-icon *ngIf="params.value === 1" svgIcon="true"></mat-icon>
      <mat-icon [ngClass]="{ false: params.value === 0 }" *ngIf="params.value == 0" svgIcon="false"></mat-icon>
    </div>
    <div *ngIf="params?.node.rowPinned">{{ params.value }}</div>
  `,
  styles: [
    `
      ::ng-deep .false.mat-icon {
        height: 19px;
        width: 19px;
        scale: 0.65 !important;
      }
    `,
  ],
})
export class PrefectureTrip implements ICellRendererAngularComp {
  /** The parameters of the Ag-Grid cell. */
  public params?: ICellRendererParams;
  typeof: any;
  notFound() {
    return typeof this.params?.value !== 'number';
  }
  /**
   * Constructor of the StatusMonthCell.
   */
  constructor() {}

  /**
   * Initializes the cell with the provided parameters.
   * @param {ICellRendererParams} params - The parameters of the Ag-Grid cell.
   */
  agInit(params: ICellRendererParams): void {
    this.params = params;
  }

  /**
   * Refreshes the cell with the provided parameters.
   * @param {ICellRendererParams} params - The parameters of the Ag-Grid cell.
   * @returns {boolean} - Indicates if the refresh was successful.
   */
  refresh(params: ICellRendererParams): boolean {
    this.params = params;
    return true;
  }
}
