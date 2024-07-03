import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'app-action-edit',
  template: ` <div>{{ params.value + '' + ('shared.hour-sign' | translate) }}</div>`,
})
export class HourViewerComponent implements ICellRendererAngularComp {
  params: ICellRendererParams;
  constructor() {}

  agInit(params: ICellRendererParams): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.params = params;
    return true;
  }
}
