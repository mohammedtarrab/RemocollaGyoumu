import { Component } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { TranslateService } from '@ngx-translate/core';
import { WindowService } from 'src/app/shared/services/window.service';
import { AccountsService } from 'src/app/modules/accounts-management/services/accounts.service';
import { ActivatedRoute } from '@angular/router';
/**
 * Angular component representing a custom header cell for exporting transaction data to Excel.
 * This component implements the IHeaderAngularComp interface to customize the Ag-Grid header cell behavior.
 */
export interface ICustomHeaderParams {
  menuIcon: string;
}

@Component({
  selector: 'em-pro-action-list',
  template: `
    <div class="header-excel" *ngIf="!this.params.displayName">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportExcelList()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-transaction-list' | translate }}</span>
        </button>
      </mat-menu>
    </div>
  `,
  styles: [
    `
      .sort-icon {
        height: 10px !important;
        line-height: 10px !important;
      }
      .drop-icon {
        cursor: pointer;
      }
      .header-cell {
        display: flex !important;
        align-items: center !important;
        justify-content: center;
      }
    `,
  ],
})
export class TransactionHeaderCell implements IHeaderAngularComp {
  public accessTranslation = availableRoutes.accountsManagement + '.' + availableRoutes.accountsList;
  public params!: IHeaderParams & ICustomHeaderParams;

  constructor(
    private translate: TranslateService,
    public accountsService: AccountsService,
    private route: ActivatedRoute
  ) {}

  agInit(params: IHeaderParams & ICustomHeaderParams): void {
    this.params = params;
  }

  refresh(params: IHeaderParams) {
    return false;
  }

  /**
   * Exports the transaction data to Excel.
   */
  exportExcelList() {
    const id = this.route.snapshot.params['id'];
    this.accountsService.exportTransactionExcelList(id).subscribe({
      next: res => {
        const fileName: string = this.translate.instant('accounts-management.accounts-list.transactions-list');
        WindowService.exportExcelFile(res, fileName);
      },
    });
  }
}
