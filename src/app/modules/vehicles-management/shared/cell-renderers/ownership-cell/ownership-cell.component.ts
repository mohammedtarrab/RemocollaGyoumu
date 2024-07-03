import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ownershipValues } from '../../enums/ownership';
/**
 * Component for rendering ownership cells in the ag-Grid.
 */
@Component({
  selector: 'app-ownership-cell',
  template: `
    <p>
      {{
        ownershipValues[params.value - 1]
          ? (accessTranslation + '.' + ownershipValues[params.value - 1].key | translate)
          : '-'
      }}
    </p>
  `,
  styles: [],
})
export class OwnershipCellComponent implements ICellRendererAngularComp {
  public accessTranslation = availableRoutes.vehiclesManagement + '.' + availableRoutes.vehiclesList;
  ownershipValues = ownershipValues;
  params: ICellRendererParams;

  constructor() {}

  agInit(params: ICellRendererParams<any, any>): void {
    this.params = params;
  }
  refresh(params: ICellRendererParams<any, any>): boolean {
    return false;
  }
}
