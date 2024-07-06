import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { Component } from '@angular/core';

/** Ag-grid Cell for showing employee Address */
@Component({
  selector: 'epm-address-cell',
  template: `
    <div class="user-cell" *ngIf="this.cell.value">
      {{ this.cell.value[0] | addressShow }}
    </div>
  `,
  styles: [
    `
      .user-cell {
        display: inherit;
      }
    `,
  ],
})
export class AddressCell implements ICellRendererAngularComp {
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
