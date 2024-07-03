import { Component, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { SalesManagementService } from '../../services/sales-management.service';
import { WindowService } from 'src/app/shared/services/window.service';
import { DateTranslatePipe } from 'src/app/shared/pipes/dateTranslate.pipe';
import * as moment from 'moment';
import { Transaction } from 'src/app/modules/accounts-management/interfaces/transaction.interface';
/**
 * Angular component for rendering a custom header cell with export options for sales data in ag-Grid.
 */
@Component({
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportSales()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-sales-list' | translate }}</span>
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
export class SalesHeaderCell implements IHeaderAngularComp {
  public componentParent;
  public accessTranslation = availableRoutes.salesManagement + '.' + availableRoutes.salesList;
  public params;
  public cell?: ICellRendererParams;
  rowData = [];
  private dateTranslate = inject(DateTranslatePipe);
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

  /**
   * Exports sales data to an Excel file.
   */
  exportSales() {
    let queryParams;
    queryParams = this.componentParent.route.queryParams.value['constructionDate'];
    if (queryParams) {
      let date = JSON.parse(this.componentParent.route.queryParams.value['constructionDate']);
      let start = moment(date.start).format('YYYY-MM-DD');
      let end = moment(date.end).format('YYYY-MM-DD');
      let name: string;
      name = `${this.translate.instant(this.accessTranslation + '.' + 'title')}: ${this.dateTranslate.transform(
        start,
        this.translate.currentLang,
        false,
        false
      )} ~ ${this.dateTranslate.transform(end, this.translate.currentLang, false, false)}`;
      this.salesManagementService.exportSalesList().subscribe(res => {
        WindowService.exportExcelFile(res, name);
      });
    } else {
      let name: string;
      name = this.translate.instant(this.accessTranslation + '.' + 'title');
      this.salesManagementService.exportSalesList().subscribe(res => {
        WindowService.exportExcelFile(res, name);
      });
    }
  }
}
