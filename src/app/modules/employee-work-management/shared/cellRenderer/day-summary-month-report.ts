import { Component, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { SignatureService } from '../../services/signature.service';

@Component({
  template: `
    <div *ngIf="!params.node.rowPinned" [ngClass]="{ noDayReport: checkIfDayReport() && !approveStaus && !confirm }">
      {{ params?.data?.day + (translate.currentLang === 'jp' ? '⽇' : '') }}
    </div>
    <div *ngIf="params.node.rowPinned">
      {{ accessTranslation + '.total' | translate }}
    </div>
  `,
  styles: [
    `
      ::ng-deep .mat-tooltip {
        left: -8px !important; /* Adjust this value as needed */
        top: calc(50% - 10px) !important; /* Adjust this value as needed */
      }
      .noDayReport {
        color: red;
        font-weight: 900;
      }
    `,
  ],
})
export class DaySummaryMonthReport implements ICellRendererAngularComp {
  public params: ICellRendererParams;
  public accessTranslation = availableRoutes.employeeTimeManagement + '.day-report-dialog';
  public translate = inject(TranslateService);
  public notCompleted = availableRoutes.employeeTimeManagement + '.' + availableRoutes.listOfDayReport;
  status: any;
  approveStaus: boolean;
  confirm: boolean;
  sub1$: any;
  private signatureService = inject(SignatureService);
  agInit(params: ICellRendererParams): void {
    this.params = params;
    this.updateStatus();
    this.watchMonthReportStatus();
  }

  refresh(params: ICellRendererParams<any>) {
    return false;
  }

  checkIfDayReport() {
    if (
      typeof this.params.data.id ==='number' &&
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

  getTooltipText(): string {
    return this.translate.instant(this.notCompleted + '.not-completed-yet-1');
  }
}
