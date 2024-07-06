import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'app-certificates-list-actions',
  template: `
    <span *ngIf="isNumber(cell.value)">{{ cell.value + ' ' + (accessTranslation + '.days' | translate) }}</span>
    <span *ngIf="!isNumber(cell.value)" class="txt-red">{{ accessTranslation + '.expired' | translate }}</span>
  `,
  styles: [
    `
      .txt-red {
        color: #ee4430;
      }
    `,
  ],
})
export class ToBeExpiredRemainingDaysCell {
  cell: ICellRendererParams;
  accessTranslation = availableRoutes.certificatesManagement + '.' + availableRoutes.toBeExpiredList;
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
