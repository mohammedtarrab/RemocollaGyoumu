import { Component, ElementRef, ViewChild } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { TranslateService } from '@ngx-translate/core';
import { SalaryManagementService } from 'src/app/modules/salary-management/services/salary-management.service';
import { WindowService } from 'src/app/shared/services/window.service';
import { RangeDatePipe } from 'src/app/shared/pipes/date-range.pipe';
/**
 * Custom header cell component for the salary list in the Ag-Grid.
 */
export interface ICustomHeaderParams {
  menuIcon: string;
}

@Component({
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportSalaryList()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-file-excel' | translate }}</span>
        </button>
      </mat-menu>
    </div>
  `,
  styles: [
    `
      :host {
        display: flex;
        align-items: center;
        ::ng-deep {
          path {
            stroke: #fff !important;
          }
        }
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
      :host ::ng-deep {
        path {
          stroke: #000 !important;
        }
      }
    `,
  ],
  providers: [RangeDatePipe],
})
export class SalaryMenuHeaderCell implements IHeaderAngularComp {
  public rowData = [];
  /**
   * Reference to the parent component.
   * @type {*}
   */
  public componentParent;
  public accessTranslation = availableRoutes.salaryManagement + '.' + availableRoutes.salaryList;
  public params;
  public cell?: ICellRendererParams;

  constructor(
    private salaryService: SalaryManagementService,
    private translate: TranslateService,
    private rangeDatePipe: RangeDatePipe
  ) {}

  agInit(params: IHeaderParams & ICustomHeaderParams): void {
    this.params = params;
    this.componentParent = this.params.context.componentParent;
  }
  /**
   * Exports the salary list to an Excel file.
   */
  exportSalaryList() {
    this.salaryService.exportExcel().subscribe(res => {
      WindowService.exportExcelFile(
        res,
        this.translate.instant(this.accessTranslation + '.file-title') +
          '__' +
          this.rangeDatePipe.transform(
            { from: this.salaryService.start, to: this.salaryService.end },
            this.translate.currentLang
          )
      );
    });
  }

  /**
   * Refreshes the header cell.
   * @param {IHeaderParams} params Header cell parameters.
   * @returns {boolean} Returns false to prevent unnecessary refresh.
   */
  refresh(params: IHeaderParams) {
    return false;
  }
}
