import { Component, ElementRef, ViewChild } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { TranslateService } from '@ngx-translate/core';
import { OvertimeListService } from '../../services/overtime-list.service';
import { WindowService } from 'src/app/shared/services/window.service';
import { RangeDatePipe } from 'src/app/shared/pipes/date-range.pipe';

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
        <button mat-menu-item (click)="exportOvertimeList()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-overtime-list' | translate }}</span>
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
      :host ::ng-deep {
        path {
          stroke: #000 !important;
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
    `,
  ],
  providers: [RangeDatePipe],
})
export class OvertimeMenuHeaderCell implements IHeaderAngularComp {
  rowData = [];
  public componentParent;
  public accessTranslation = availableRoutes.overtimeManagement + '.' + availableRoutes.overtimeList;
  public params;
  public cell?: ICellRendererParams;
  constructor(
    private overtimeListService: OvertimeListService,
    private translate: TranslateService,
    private rangeDatePipe: RangeDatePipe
  ) {}

  agInit(params: IHeaderParams & ICustomHeaderParams): void {
    this.params = params;
    this.componentParent = this.params.context.componentParent;
  }

  exportOvertimeList() {
    this.overtimeListService.exportOvertimeList().subscribe(res => {
      WindowService.exportExcelFile(
        res,
        this.translate.instant(this.accessTranslation + '.title') +
          '__' +
          this.rangeDatePipe.transform(
            { from: this.overtimeListService.start, to: this.overtimeListService.end },
            this.translate.currentLang
          )
      );
    });
  }

  refresh(params: IHeaderParams) {
    return false;
  }
}
