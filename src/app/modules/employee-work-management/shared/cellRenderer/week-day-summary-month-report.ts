import { Component, OnDestroy, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { Subscription } from 'rxjs';
import { availableRoutes } from 'src/app/core/constants/routes';
import { SignatureService } from '../../services/signature.service';

/**
 * Angular component for rendering a custom header cell with export options for sales data in ag-Grid.
 */
@Component({
  template: `
    <div [ngClass]="{ noDayReport: checkIfDayReport() && !approveStaus && !confirm }">
      {{ params.data.week_day ? transChild.instant('week.' + weekDay[(params.data.week_day.index + 6) % 7]) : '' }}
    </div>
  `,
  styles: [
    `
      .noDayReport {
        color: red;
        font-weight: 900;
      }
    `,
  ],
})
export class WeekDaySummaryMonthReport implements ICellRendererAngularComp, OnDestroy {
  public accessTranslation = availableRoutes.employeeTimeManagement + '.' + availableRoutes.listOfAnnualReport;
  public params: ICellRendererParams;
  public transChild = inject(TranslateService);
  public weekDay: string[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
  status: any;
  approveStaus: boolean;
  confirm: boolean;
  sub1$: Subscription;
  private signatureService = inject(SignatureService);

  agInit(params: ICellRendererParams): void {
    this.params = params;
    this.updateStatus();
    this.watchMonthReportStatus();
  }
  refresh(params: ICellRendererParams<any>) {
    this.params = params;
    return false;
  }
  checkIfDayReport() {
    if (
      typeof this.params?.data.id === 'number' &&
      this.params?.data?.is_filled !== 1 &&
      !this.params.node.rowPinned &&
      this.params.data?.is_active
    )
      return true;
    else return false;
  }
  updateStatus() {
    this.status = this.params?.context?.componentParent.employeeData?.status;
    if (this.status) {
      for (let index = 0; index < this.status.length - 1; index++) {
        if (this.status[index].id) {
          this.confirm = true;
          break;
        } else {
          this.confirm = false;
        }
      }
      if (this.status[3].id) {
        this.approveStaus = true;
      } else {
        this.approveStaus = false;
      }
    }
  }
  watchMonthReportStatus() {
    this.sub1$ = this.signatureService.updateMonthReportStatus$.subscribe(v => {
      if (v) {
        this.confirm = true;
      } else {
        this.confirm = false;
      }
    });
  }
  ngOnDestroy(): void {
    this.sub1$?.unsubscribe();
  }
}
