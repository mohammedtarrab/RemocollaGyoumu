import { Component } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { IHeaderParams } from 'ag-grid-community';

/** Ag-grid Cell for showing Heading columns labels */
export interface ICustomHeaderParams {
  menuIcon: string;
}

@Component({
  selector: 'epm-custom-header',
  template: `
    <div class="header-cell" *ngIf="this.params.displayName">
      {{ this.params.displayName }}
    </div>
  `,
  styles: [
    `
      .header-cell {
        display: flex !important;
        align-items: center !important;
      }
    `,
  ],
})
export class HeaderCell implements IHeaderAngularComp {
  public params!: IHeaderParams & ICustomHeaderParams;

  agInit(params: IHeaderParams & ICustomHeaderParams): void {
    this.params = params;
  }

  refresh(params: IHeaderParams) {
    return false;
  }
}
