import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { fieldOptions } from '../../interfaces/sale-field.const';
import { availableRoutes } from 'src/app/core/constants/routes';
/**
 * Angular component for rendering a cell with sales field information in ag-Grid.
 */
@Component({
  selector: 'app-sales-field-cell',
  template: ` <span *ngIf="index > -1"> {{ accessTranslation + '.' + fieldOptions[index]?.key | translate }}</span> `,
})
export class SalesFieldCellComponent implements ICellRendererAngularComp {
  index: number = -1;
  fieldOptions = fieldOptions;
  accessTranslation = availableRoutes.salesManagement + '.' + availableRoutes.salesList;

  agInit(params: ICellRendererParams<any, any>): void {
    this.index = fieldOptions.findIndex(e => {
      return params.value === e.value;
    });
  }

  /**
   * Refreshes the cell renderer. Always returns true to indicate that the refresh is successful.
   * @param {ICellRendererParams<any, any>} params ag-Grid cell renderer parameters.
   * @returns {boolean} Always returns true.
   */
  refresh(params: ICellRendererParams<any, any>): boolean {
    this.index = fieldOptions.findIndex(e => {
      return params.value === e.value;
    });
    return true;
  }
}
