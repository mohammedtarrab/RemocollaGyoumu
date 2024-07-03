import { Component, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
@Component({
  template: `
    <!-- <div > -->
    <mat-icon
      style="color: #FFD93D !important; margin-top: 5px !important;"
      *ngIf="params?.data.is_real_save === 0 "
      matTooltipPosition="left"
      matTooltip="{{ getTooltipText() }}"
      svgIcon="not_completed_yet_icon"></mat-icon>
    <!-- </div> -->
  `,
  styles: [
    `
      // ::ng-deep .mat-tooltip {
      //     left: -8px !important; /* Adjust this value as needed */
      //     top: calc(50% - 10px) !important; /* Adjust this value as needed */
      // }
    `,
  ],
})
export class iconNotCompletedYet implements ICellRendererAngularComp {
  public params: ICellRendererParams;
  public accessTranslation = availableRoutes.employeeTimeManagement + '.day-report-dialog';
  public translate = inject(TranslateService);
  public notCompleted = availableRoutes.employeeTimeManagement + '.' + availableRoutes.listOfDayReport;
  agInit(params: ICellRendererParams): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams<any>) {
    this.params = params;
    return false;
  }

  getTooltipText(): string {
    return this.translate.instant(this.notCompleted + '.not-completed-yet-1');
  }
}
