import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'app-certificates-list-actions',
  template: `
    <span>
      {{ cell.value ? cell.value + ' ' + (accessTranslation + '.years' | translate) : '-' }}
    </span>
  `,
  styles: [``],
})
export class ValidityYearsCell {
  cell: ICellRendererParams;
  accessTranslation = availableRoutes.certificatesManagement + '.' + availableRoutes.certificatesList;
  constructor() {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    return false;
  }
  isNumber(value) {
    return typeof value == 'number';
  }
}
