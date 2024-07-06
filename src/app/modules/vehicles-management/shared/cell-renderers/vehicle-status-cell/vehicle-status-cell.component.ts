import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { vehicleStatusesValues } from '../../enums/vehicle-statuses';
import { availableRoutes } from 'src/app/core/constants/routes';
/**
 * Component for rendering vehicle status cells in the ag-Grid.
 */
@Component({
  selector: 'app-vehicle-status-cell',
  template: `
    <p class="{{ vehicleStatusesValues[params.value - 1] ? vehicleStatusesValues[params.value - 1].key : 'honto' }}">
      {{
        vehicleStatusesValues[params.value - 1]
          ? (accessTranslation + '.' + vehicleStatusesValues[params.value - 1].key | translate)
          : '-'
      }}
    </p>
  `,
  styles: [
    `
      .in-service,
      .out-of-service {
        color: #6bcb77;
        font-size: 1rem;
        font-weight: 500;
      }
    `,
  ],
})
export class VehicleStatusCellComponent implements ICellRendererAngularComp {
  public accessTranslation = availableRoutes.vehiclesManagement + '.' + availableRoutes.vehiclesList;
  vehicleStatusesValues = vehicleStatusesValues;
  params: ICellRendererParams;

  agInit(params: ICellRendererParams<any, any>): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    return false;
  }
}
