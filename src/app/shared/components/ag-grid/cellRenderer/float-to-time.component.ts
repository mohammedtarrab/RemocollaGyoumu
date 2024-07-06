import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { Component } from '@angular/core';
/** Shared cell for convert Float number to time view via floatToTime shared pipe */

@Component({
  selector: 'app-time-cell',
  template: ` <div>{{ params.value | floatToTime }}</div> `,
})
export class TimeCellComponent implements ICellRendererAngularComp {
  public params;

  agInit(params: ICellRendererParams): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams) {
    return false;
  }
}
