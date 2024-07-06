import { Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormControl } from '@angular/forms';
import { SalesManagementService } from '../../../services/sales-management.service';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
/**
 * Angular component representing a dialog for displaying a monthly payments chart.
 */
@Component({
  selector: 'monthly-payments-chart-dialog-user',
  templateUrl: './monthly-payments-chart.dialog.html',
  styleUrls: ['./monthly-payments-chart.dialog.scss'],
})
export class MonthlyPaymentsChartDialog implements OnInit, OnDestroy {
  // the following code is used to store monthlyPaymentChartCtx html reference
  @ViewChild('monthlyPaymentChartCtx', { static: true }) monthlyPaymentChartCtx: ElementRef;
  // the following code is used to store monthlyPaymentChart to access it later
  monthlyPaymentChart;
  chartData;
  statusControl: FormControl;
  subscription: Subscription;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private salesManagementService: SalesManagementService,
    public translate: TranslateService
  ) {}

  ngOnInit(): void {
    // the following code initialize status form control
    this.statusControl = new FormControl<number>(3);
    this.initChart(3);
    this.subscription = this.statusControl.valueChanges.subscribe(res => {
      this.initChart(res);
    });
  }

  initChart(type) {
    this.salesManagementService
      .getPaymentChartData(this.data?.date?.endDate.split('-')[0], type)
      .subscribe(({ monthlyPaymentChart }) => {
        this.chartData = monthlyPaymentChart;
      });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
