import { Component, ViewChild, ElementRef } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { WindowService } from 'src/app/shared/services/window.service';
import { CustomersManagementService } from '../../services/customers-management.service';

@Component({
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportCustomers()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-customer-list' | translate }}</span>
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
export class CustomersHeaderCell implements IHeaderAngularComp {
  public rowData = [];
  public componentParent;
  public accessTranslation = availableRoutes.customersManagement + '.' + availableRoutes.customersList;
  public params;
  public cell?: ICellRendererParams;

  constructor(
    private translate: TranslateService,
    private customersManagementService: CustomersManagementService
  ) {}

  agInit(params: IHeaderParams<any>): void {
    this.params = params;
    this.componentParent = this.params.context.componentParent;
  }

  refresh(params: IHeaderParams) {
    return false;
  }

  exportCustomers() {
    let name: string;
    if (this.translate.currentLang == 'en') {
      name = 'Customers List';
    } else {
      name = '顧客一覧';
    }
    this.customersManagementService.exportCustomersList().subscribe(res => {
      WindowService.exportExcelFile(res, name);
    });
  }
}
