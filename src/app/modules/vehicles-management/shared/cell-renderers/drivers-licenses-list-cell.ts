import { Component } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
/**
 * Header cell component for the Drivers Licenses list in Ag-Grid.
 */
@Component({
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportDriversLicensesList()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ componentParent.accessTranslation + '.export-drivers-licenses-list' | translate }}</span>
        </button>
      </mat-menu>
    </div>
  `,
  styles: [
    `
      :host {
        display: flex;
        align-items: center;
      }
      .header-excel {
        width: 100% !important;
        display: flex !important;
        align-items: center !important;
        justify-content: flex-end !important;
      }
      .sort-icon {
        height: 10px !important;
        line-height: 10px !important;
      }
      .header-cell {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;
      }
    `,
  ],
})
export class DriversLicensesListHeaderCell implements IHeaderAngularComp {
  public componentParent;
  public params;
  public cell?: ICellRendererParams;

  constructor() {}

  agInit(params: IHeaderParams<any>): void {
    this.params = params;
    this.componentParent = this.params.context.componentParent;
  }
  rowData = [];

  refresh(params: IHeaderParams) {
    return false;
  }

  exportDriversLicensesList() {
    // WindowService.exportExcelFile(res, fileName);
  }
}
