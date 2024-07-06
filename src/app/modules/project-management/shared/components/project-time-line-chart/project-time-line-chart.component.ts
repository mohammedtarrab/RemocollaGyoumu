import { Component, ElementRef, Input, OnChanges, SimpleChanges, OnInit, ViewChild } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import Chart from 'chart.js/auto';
import { DateTranslatePipe } from 'src/app/shared/pipes/dateTranslate.pipe';
import { TranslateService } from '@ngx-translate/core';
import { darkenColor } from 'src/app/shared/functions/darkenColor';

/**
 * Angular component representing a timeline chart for project hours.
 */
@Component({
  selector: 'app-project-time-line-chart',
  templateUrl: './project-time-line-chart.component.html',
  styleUrls: ['./project-time-line-chart.component.scss'],
  providers: [DateTranslatePipe],
})
export class ProjectTimeLineChartComponent implements OnInit, OnChanges {
  /**
   * Reference to the HTML element used for the project timeline chart.
   * @type {ElementRef<any>}
   */
  @ViewChild('projectTimelineElement') projectTimelineElement: ElementRef<any>;
  /**
   * Input property for passing project timeline chart details.
   * @type {{ date: string; hours: string }[]}
   */
  @Input('projectTimeLineChartDetails') projectTimeLineChartDetails: { date: string; hours: string }[];
  /**
   * Input property for specifying the color of the chart.
   * @type {string}
   */
  @Input('chartColor') chartColor: string;
  /**
   * Reference to the Chart.js instance for the project timeline chart.
   * @type {any}
   */
  public projectTimelineChart: any;
  /**
   * Translation key for access.
   * @type {string}
   */
  public accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;

  constructor(
    private datePipe: DateTranslatePipe,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.translate.onLangChange.subscribe(() => {
      this.projectTimelineChart?.destroy();
      this.drawProjectTimelineChart();
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['projectTimeLineChartDetails']?.currentValue) {
      this.projectTimelineChart?.destroy();
      this.drawProjectTimelineChart();
    }
  }

  /**
   * Draws the project timeline chart using Chart.js.
   */
  drawProjectTimelineChart() {
    const _self = this;
    this.projectTimelineChart = new Chart(this.projectTimelineElement.nativeElement, {
      options: {
        plugins: {
          legend: {
            display: false,
          },
        },
        responsive: true,
        scales: {
          y: {
            suggestedMin: 0,
            suggestedMax: 8,
            beginAtZero: true,
            display: true,
            ticks: {
              callback: function (val, index) {
                if (Math.floor(+val) === val) {
                  return val + _self.translate.instant('shared.hour-sign');
                }
                return null;
              },
            },
            grid: {
              display: true,
              drawTicks: true,
            },
          },
          x: {
            display: true,
            grid: {
              display: false,
              drawTicks: true,
            },
          },
        },
      },
      data: {
        labels: this.projectTimeLineChartDetails.map(p => {
          return this.datePipe.transform(p.date);
        }),
        datasets: [
          {
            type: 'bar',
            label: '',
            data: this.projectTimeLineChartDetails.map(p => {
              return p.hours;
            }),
            backgroundColor: this.chartColor,
            borderColor: '#00000',
            borderWidth: 1,
            barThickness: 50,
            hoverBackgroundColor: darkenColor(this.chartColor, 10),
          },
        ],
      },
    });
  }
}
