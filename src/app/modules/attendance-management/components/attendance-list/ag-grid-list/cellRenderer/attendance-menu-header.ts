import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AttendanceManagementService } from 'src/app/modules/attendance-management/services/attendance-management.service';
import { DateTranslatePipe } from 'src/app/shared/pipes/dateTranslate.pipe';
import { WindowService } from 'src/app/shared/services/window.service';
/**
 * A custom header cell component for managing attendance with export functionality.
 */
@Component({
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportAttendanceList()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-attendance-list' | translate }}</span>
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
export class AttendanceMenuHeaderCell implements IHeaderAngularComp {
  public componentParent;
  public accessTranslation = availableRoutes.attendanceManagement + '.' + availableRoutes.attendanceList;
  public cell;

  constructor(
    private attendanceService: AttendanceManagementService,
    private translate: TranslateService,
    private dateTranslatePipe: DateTranslatePipe
  ) {}

  agInit(params: IHeaderParams): void {
    this.cell = params;
    this.componentParent = this.cell.context.componentParent;
  }
  refresh(params: IHeaderParams) {
    return false;
  }

  /**
   * Exports the attendance list to an Excel file.
   */
  exportAttendanceList() {
    this.attendanceService.exportExcelAttendanceList().subscribe(res => {
      WindowService.exportExcelFile(
        res,
        this.translate.instant(this.accessTranslation + '.title') +
          '__' +
          this.dateTranslatePipe.transform(this.attendanceService.date, this.translate.currentLang, false)
      );
    });
  }
}
