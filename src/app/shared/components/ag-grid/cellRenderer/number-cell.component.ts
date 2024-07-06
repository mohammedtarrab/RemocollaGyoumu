import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
/** Shared Row Index viewer for ag-grid rows */
@Component({
  selector: 'app-number-cell',
  template: ` <p>{{ params.rowIndex + 1 }}</p> `,
  styles: [],
})
export class NumberCellComponent implements ICellRendererAngularComp {
  params: ICellRendererParams;

  agInit(params: ICellRendererParams<any, any>): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    return false;
  }
}
