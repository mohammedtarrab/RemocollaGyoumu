import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
/** Just for view hours sign beside the hours value */
@Component({
  template: `
    <div class="rate-board">
      {{ cell.value + ('shared.hour-sign' | translate) }}
    </div>
  `,
  styles: [``],
})
export class SpentHoursCell implements ICellRendererAngularComp {
  public cell: ICellRendererParams;
  constructor() {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }
  refresh(params: ICellRendererParams): boolean {
    return false;
  }
}
