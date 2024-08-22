import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  template: `
    <span *ngIf="params.node.rowPinned">
      {{ accessTranslation + '.total' | translate }}
    </span>
    <span *ngIf="!params.node.rowPinned">{{ params.value }} </span>
  `,
  styles: [``],
})
export class TotalCell implements ICellRendererAngularComp {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsDashboard;
  params: ICellRendererParams<any, any>;

  constructor() {}

  agInit(params: ICellRendererParams<any>): void {
    this.params = params;
  }
  refresh(params: ICellRendererParams) {
    return false;
  }
}
