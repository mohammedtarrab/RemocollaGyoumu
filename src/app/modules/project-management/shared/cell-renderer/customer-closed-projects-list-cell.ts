import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { WindowService } from 'src/app/shared/services/window.service';
import { M23ListsService } from '../../services/m23-lists.service';
/**
 * Angular component representing the header cell for the customer closed projects list in AG-Grid.
 */
@Component({
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button
          mat-menu-item
          (click)="exportClosedProjectsList()"
          [title]="accessTranslation + '.export-company-closed-project-list' | translate">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-customer-closed-project-list' | translate }}</span>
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
export class CustomerClosedProjectsListHeaderCell implements IHeaderAngularComp {
  public componentParent;
  public accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.closedProjectsList;
  public params;
  public rowData = [];
  public cell?: ICellRendererParams;

  constructor(
    private m23ListsService: M23ListsService,
    private translate: TranslateService
  ) {}

  agInit(params: IHeaderParams<any>): void {
    this.params = params;
    this.componentParent = this.params.context.componentParent;
  }

  refresh(params: IHeaderParams) {
    return false;
  }

  /**
   * Exports the customer closed projects list to Excel.
   */
  exportClosedProjectsList() {
    this.m23ListsService.exportCustomerClosedProjectsListExcel().subscribe({
      next: res => {
        let fileName = '';
        if (this.translate.currentLang == 'jp') {
          fileName = '顧客終了済プロジェクト一覧';
        } else {
          fileName = 'Closed Customer Project List';
        }
        WindowService.exportExcelFile(res, fileName);
      },
    });
  }
}
