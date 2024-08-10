import { Component } from '@angular/core';
import { ICellRendererAngularComp, IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'app-duration',
  template: ` <p *ngIf="params.value">{{ params.value + (accessTranslation + '.hr' | translate) }}</p> `,
  styles: [],
})
export class DurationCellComponent implements ICellRendererAngularComp {
  params: ICellRendererParams;
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsList;

  agInit(params: ICellRendererParams<any>): void {
    this.params = params;
  }
  refresh(params: ICellRendererParams<any>): boolean {
    return false;
  }
}
