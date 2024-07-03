import { Component, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { SalesManagementService } from '../../services/sales-management.service';
import { WindowService } from 'src/app/shared/services/window.service';
import { DateTranslatePipe } from 'src/app/shared/pipes/dateTranslate.pipe';
import * as moment from 'moment';
/**
 * Angular component for the header cell of the "Sale Payments" column in ag-Grid.
 */
@Component({
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportSalePayments()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-payments' | translate }}</span>
        </button>
      </mat-menu>
    </div>
  `,
  styles: [
    `
      :host {
        display: flex;
        align-items: center;
      }
      .header-excel {
        width: 100% !important;
        display: flex !important;
        align-items: center !important;
        justify-content: flex-end !important;
      }
      .sort-icon {
        height: 10px !important;
        line-height: 10px !important;
      }
      .header-cell {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;
      }
    `,
  ],
})
export class SalePaymentsHeaderCell implements IHeaderAngularComp {
  accessTranslation = availableRoutes.salesManagement + '.' + availableRoutes.salesPayments;
  public componentParent;
  rowData = [];
  private dateTranslate = inject(DateTranslatePipe);

  public params;
  public cell?: ICellRendererParams;
  constructor(
    private translate: TranslateService,
    private salesManagementService: SalesManagementService
  ) {}

  agInit(params: IHeaderParams<any>): void {
    this.params = params;
    this.componentParent = this.params.context.componentParent;
  }

  refresh(params: IHeaderParams) {
    return false;
  }

  exportSalePayments() {
    let fileName: string;
    let queryParams;
    const year = this.componentParent.initialDate.year;
    queryParams = this.componentParent.route.queryParams.value['datePickerRange'];
    if (queryParams) {
      let date = JSON.parse(this.componentParent.route.queryParams.value['datePickerRange']);
      let start = moment(date.start).format('YYYY-MM-DD');
      let end = moment(date.end).format('YYYY-MM-DD');
      fileName = ` ${this.translate.instant(this.accessTranslation + '.title')}: ${this.dateTranslate.transform(
        start,
        this.translate.currentLang,
        false,
        false
      )} ~ ${this.dateTranslate.transform(end, this.translate.currentLang, false, false)}`;
      this.salesManagementService.exportPayments(year).subscribe(res => {
        WindowService.exportExcelFile(res, fileName);
      });
    } else {
      fileName = `${this.translate.instant(this.accessTranslation + '.title')}:${this.dateTranslate.transform(
        this.componentParent.startDate,
        this.translate.currentLang,
        true,
        false
      )} ~${this.dateTranslate.transform(this.componentParent.endDate, this.translate.currentLang, true, false)}`;
      this.salesManagementService.exportPayments(year).subscribe(res => {
        WindowService.exportExcelFile(res, fileName);
      });
    }
  }
}
