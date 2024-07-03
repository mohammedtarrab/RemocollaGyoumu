import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { TranslateService } from '@ngx-translate/core';
/** Shared translated date range cell */
@Component({
  template: `
    <span *ngIf="cell.value?.start && cell.value?.end">
      {{ cell.value?.start | dateTranslate: translate.currentLang }} ~
      {{ cell.value?.end | dateTranslate: translate.currentLang }}
    </span>
    <span *ngIf="(!cell.value?.start || !cell.value?.end) && cell['withDash']"> - </span>
  `,
})
export class DateRanegTranslateCell implements ICellRendererAngularComp {
  public accessTranslation = availableRoutes.employeeTimeManagement + '.' + availableRoutes.monthReports;
  public cell?: ICellRendererParams;

  constructor(public translate: TranslateService) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
}
