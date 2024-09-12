import { Component, EventEmitter, ElementRef, Input, Output, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { Chart } from 'chart.js';
import { M23Chart } from 'src/app/modules/project-management/interfaces/chart.interface';
import { CharterService } from 'src/app/modules/project-management/services/charter.service';
import { DateTranslatePipe } from 'src/app/shared/pipes/dateTranslate.pipe';

@Component({
  selector: 'm23-spent-hours-chart',
  templateUrl: './spent-hours-chart.component.html',
  styleUrls: ['./spent-hours-chart.component.scss'],
  providers: [DateTranslatePipe],
})
export class SpentHoursChartComponent implements M23Chart {
  @ViewChild('projectHours') private projectHours: ElementRef<any>;
  @Input('accessTranslation') accessTranslation: string;
  @Output('dateRange') dateRange: EventEmitter<any> = new EventEmitter<any>();
  private projectHoursChart;
  public data;
  daysRange: any = null;
  projectId: any;
  startMonth: any = null;
  endMonth: any = null;
  hoursChartFormGroup;
  initialDate: { year: number; month: number; day: number };

  constructor(
    private translate: TranslateService,
    private fb: FormBuilder,
    private charterService: CharterService,
    private dateTranslatePipe: DateTranslatePipe
  ) {
    this.hoursChartFormGroup = this.fb.group({
      type: ['day', [Validators.required]],
      datePickerRange: this.fb.group({
        start: [null],
        end: [null],
      }),
    });
  }

  public draw() {
    if (this.projectHoursChart) {
      this.projectHoursChart?.destroy();
    }
    this.projectHoursChart = new Chart(this.projectHours.nativeElement, {
      type: 'line',
      data: {
        labels: this.getTranslatedLabels,
        datasets: [
          {
            label: this.translate.instant(this.accessTranslation + '.hours'),
            borderWidth: 2,
            data: this.getValues,
            borderColor: '#ff6b6b',
            backgroundColor: '#ff6b6bd1',
            fill: true,
            // borderCapStyle: 'butt',
            // borderDash: [5, 5],
            tension: 0.5,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: this.translate.instant(this.accessTranslation + '.spent-hours'),
          },
        },
        scales: {
          y: {
            display: true,
            beginAtZero: true,
            suggestedMax: 25,
            ticks: {
              callback: val => {
                return val + '' + this.translate.instant(`${this.accessTranslation}.hr`);
              },
            },
            grid: {
              display: true,
              drawTicks: true,
            },
          },
          x: {
            display: true,
            beginAtZero: true,
            grid: {
              display: false,
              drawTicks: true,
            },
          },
        },
      },
    });
  }
  onRangeUpdated(date: { start: string; end: string }) {
    this.daysRange = date;
  }
  destroy() {
    this.projectHoursChart?.destroy();
  }
  applyDaysChartFilter() {
    const date = this.daysRange;
    this.dateRange.emit(date);
    if (date && date.start && date.end)
      this.charterService.getHoursSpentChart(this.projectId, 'day', date).subscribe(res => {
        this.projectHoursChart.options.scales.y.suggestedMax = 25;
        this.updateChartData(res);
      });
    else {
      this.charterService.getProjectCharter(this.projectId).subscribe(res => {
        // this.projectHoursChart.options.scales.y.suggestedMax = 25;
        this.updateChartData(res);
      });
    }
  }
  updateDate(date, type: string) {
    if (type === 'start') {
      this.startMonth = date;
    } else if (type === 'end') {
      this.endMonth = date;
    }
  }
  applyMonthsChartFilter() {
    let date: { start; end };
    if (this.startMonth.month === this.endMonth.month) {
      date = {
        start: `${this.startMonth.year}-${this.startMonth.month}-1`,
        end: `${this.endMonth.year}-${this.endMonth.month}-31`,
      };
    } else {
      date = {
        start: `${this.startMonth.year}-${this.startMonth.month}-1`,
        end: `${this.endMonth.year}-${this.endMonth.month}-1`,
      };
    }
    this.dateRange.emit(date);
    this.charterService.getHoursSpentChart(this.projectId, 'month', date).subscribe(res => {
      this.projectHoursChart.options.scales.y.suggestedMax = 125;
      this.updateChartData(res);
    });
  }
  setData(res) {
    this.initialDate = res.current;
    this.projectId = res.data?.id;
    this.data = res.data?.projectSpentHours;
  }
  resize() {
    this.projectHoursChart?.resize();
  }
  private get getTranslatedLabels() {
    const arr = [];
    this.data?.forEach(e => {
      arr.push(this.dateTranslatePipe.transform(e.date));
    });
    return arr;
  }
  private get getValues() {
    const arr: number[] = [];
    this.data?.forEach(e => {
      arr.push(e.hours);
    });
    return arr;
  }
  updateLang() {
    this.destroy();
    this.draw();
  }
  private updateChartData(res) {
    if (res.data.projectSpentHours) {
      this.data = res.data.projectSpentHours;
    } else this.data = res.data;

    this.projectHoursChart.data.datasets[0].data = this.getValues;
    this.projectHoursChart.data.labels = this.getTranslatedLabels;
    this.projectHoursChart.update();
  }
  reset() {
    this.dateRange.emit(null);
    this.charterService.getProjectCharter(this.projectId).subscribe(res => {
      this.projectHoursChart.options.scales.y.suggestedMax = 25;
      this.hoursChartFormGroup.get('datePickerRange').reset();
      this.updateChartData(res);
    });
  }
}
