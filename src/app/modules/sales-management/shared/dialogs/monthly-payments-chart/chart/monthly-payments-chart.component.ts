import { CurrencyPipe } from '@angular/common';
import { Component, ElementRef, Input, OnChanges, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Chart } from 'chart.js/auto';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DateTranslatePipe } from 'src/app/shared/pipes/dateTranslate.pipe';
/** Handles monthlyPaymentsChart data and draw. */
@Component({
  selector: 'm34-monthly-payments-chart',
  template: `<canvas #monthlyPaymentsChartCtx></canvas>`,
  styles: [
    `
      :host {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;
      }
      canvas {
        width: 100%;
      }
    `,
  ],
  providers: [CurrencyPipe],
})
export class MonthlyPaymentsChartComponent implements OnInit, OnChanges {
  @Input('data') data;
  @ViewChild('monthlyPaymentsChartCtx', { static: true }) monthlyPaymentsChartCtx: ElementRef;
  monthlyPaymentsChart: Chart;
  accessTranslation = availableRoutes.salesManagement + '.' + availableRoutes.salesPayments;

  constructor(
    private translate: TranslateService,
    private dateTranslate: DateTranslatePipe,
    private currencyPipe: CurrencyPipe
  ) {}

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data']?.currentValue) {
      this.drawChart(changes['data']?.currentValue);
    }
  }

  drawChart(data) {
    if (this.monthlyPaymentsChart) {
      this.monthlyPaymentsChart.destroy();
    }
    const labels = [];
    const amounts = [];
    const payments = [];
    // loop through the backend data and push it to labels, amounts and payments arrays
    data.forEach(({ starts_date, amount, payment_count }) => {
      labels.push(this.dateTranslate.transform(starts_date, this.translate.currentLang, true));
      amounts.push(amount);
      payments.push(payment_count);
    });
    this.monthlyPaymentsChart = new Chart(this.monthlyPaymentsChartCtx.nativeElement, {
      options: {
        responsive: true,
        plugins: {
          tooltip: {
            displayColors: false,
            callbacks: {
              beforeLabel: context => {
                return this.translate.instant(this.accessTranslation + '.title') + ': ' + payments[context.dataIndex];
              },
              label: context => {
                return '';
              },
              afterLabel: context => {
                return (
                  this.translate.instant(this.accessTranslation + '.amount') +
                  ': ' +
                  this.currencyPipe.transform(amounts[context.dataIndex], 'JPY', 'symbol', '1.0-0')
                );
              },
            },
          },
          legend: {
            display: false,
          },
        },
        scales: {
          y: {
            max: 100000,
            display: true,
            ticks: {
              callback: (val, index) => {
                if (val == 100000) {
                  return '';
                }
                return this.currencyPipe.transform(val, 'JPY', 'symbol', '1.0-0');
              },
            },
            grid: {
              display: true,
              drawTicks: true,
            },
          },
        },
      },

      data: {
        labels: labels,
        datasets: [
          {
            type: 'bar',
            label: '',
            data: amounts,
            backgroundColor: '#23c0a3',
            borderColor: '#23c0a3',
            borderWidth: 2,
          },
        ],
      },
    });
  }
}
