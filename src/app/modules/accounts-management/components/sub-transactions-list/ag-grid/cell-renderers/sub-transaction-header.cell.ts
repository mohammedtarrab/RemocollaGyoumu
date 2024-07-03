import { Component } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { TranslateService } from '@ngx-translate/core';
import { WindowService } from 'src/app/shared/services/window.service';
import { AccountsService } from 'src/app/modules/accounts-management/services/accounts.service';
import { ActivatedRoute } from '@angular/router';
/**
 * Custom Angular component for the header cell in the sub-transactions grid.
 * This component provides a header cell with an export to Excel option.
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
          <span>{{ accessTranslation + '.export-sub-transaction-list' | translate }}</span>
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
export class SubTransactionHeaderCell implements IHeaderAngularComp {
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
   * Exports the sub-transactions list to Excel.
   */
  exportExcelList() {
    const id = this.route.snapshot.params['transId'];
    this.accountsService.exportSubTransactionExcelList(id).subscribe({
      next: res => {
        const fileName: string = this.translate.instant('accounts-management.accounts-list.sub-transactions-list');
        WindowService.exportExcelFile(res, fileName);
      },
    });
  }
}
