import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { TranslateService } from '@ngx-translate/core';
/** Shared translated date cell */

@Component({
  template: `
    <span *ngIf="cell['withoutDay'] && cell.value">
      {{ cell.value | dateTranslate: translate.currentLang : true }}
    </span>
    <span *ngIf="!cell['withoutDay'] && cell.value">
      {{ cell.value | dateTranslate: translate.currentLang }}
    </span>
    <span *ngIf="!cell.value && cell['withDash']"> - </span>
    <span *ngIf="cell.node.rowPinned && cell['isPinned']">
      {{ accessTranslation + '.total' | translate }}
    </span>
  `,
  styles: [``],
})
export class DateTranslateCell implements ICellRendererAngularComp {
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
