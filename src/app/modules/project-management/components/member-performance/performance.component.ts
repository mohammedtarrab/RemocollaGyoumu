import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import Chart from 'chart.js/auto';
import { TranslateService } from '@ngx-translate/core';
import { DashboardService } from '../../services/dashboard.service';
import { MemberPerformance, MonthPerformance } from '../../interfaces/member-performance.interface';
import { CustomDate } from 'src/app/shared/components/datepicker/datepicker.interface';

@Component({
  selector: 'app-performance',
  templateUrl: './performance.component.html',
  styleUrls: ['./performance.component.scss'],
})
export class PerformanceComponent implements OnInit {
  @ViewChild('qualityProductivity') qualityProductivityCtx: ElementRef<any>;
  qualityProductivityChart: Chart;
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsDashboard;
  currentYear: CustomDate;
  memberPerformance: MemberPerformance;
  months: MonthPerformance[];
  constructor(
    private translate: TranslateService,
    private dashboardService: DashboardService
  ) {}

  ngOnInit(): void {
    this.getMemberDetails();
  }

  updateDate(date) {
    if (this.qualityProductivityChart) this.qualityProductivityChart?.destroy();
    const year = date.year;
    if (year)
      this.dashboardService.getPerformanceStats(year).subscribe(res => {
        this.memberPerformance = res.data;
        this.months = res.data.months;
        this.currentYear = { year: +res.data.currentYear };
        this.drawChart();
      });
  }

  getMemberDetails() {
    this.dashboardService.getPerformanceStats().subscribe(res => {
      this.memberPerformance = res.data;
      this.months = res.data.months;
      this.currentYear = { year: +res.data.currentYear };
      this.drawChart();
    });
  }

  drawChart() {
    this.translate.onLangChange.subscribe(res => {
      this.updateLanguage(this.qualityProductivityChart, res.lang);
    });
    this.qualityProductivityChart = new Chart(this.qualityProductivityCtx.nativeElement, {
      options: {
        responsive: true,
        scales: {
          y: {
            suggestedMax: 5,
            display: true,
            beginAtZero: true,
            grid: {
              display: true,
              drawTicks: true,
            },
            ticks: {
              callback: function (val, index) {
                if (Math.floor(+val) === val) {
                  return ' ★ ' + val;
                }
                return null;
              },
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
        labels: [
          this.translate.instant('months.january'),
          this.translate.instant('months.february'),
          this.translate.instant('months.march'),
          this.translate.instant('months.april'),
          this.translate.instant('months.may'),
          this.translate.instant('months.june'),
          this.translate.instant('months.july'),
          this.translate.instant('months.august'),
          this.translate.instant('months.september'),
          this.translate.instant('months.october'),
          this.translate.instant('months.november'),
          this.translate.instant('months.december'),
        ],
        datasets: [
          {
            type: 'bar',
            label: this.translate.instant('projects-management.projects-dashboard.quality'),
            data: this.generateQuality(),
            backgroundColor: '#ff6b6bd1',
            borderColor: '#ff6b6b',
            borderWidth: 2,
          },
          {
            type: 'bar',
            label: this.translate.instant('projects-management.projects-dashboard.productivity'),
            data: this.generateProductivity(),
            backgroundColor: '#23c0a3',
            borderColor: '#23c0a3',
            borderWidth: 2,
          },
        ],
      },
    });
  }

  generateQuality(): number[] {
    const arr: number[] = new Array(12).fill(0);
    for (let i = 0; i < arr.length; i++) {
      const monthData = this.months.find(d => d.month === i + 1);
      if (monthData) arr[i] = monthData.quality;
    }
    return arr;
  }

  generateProductivity(): number[] {
    const arr: number[] = new Array(12).fill(0);
    for (let i = 0; i < arr.length; i++) {
      const monthData = this.months.find(d => d.month === i + 1);
      if (monthData) arr[i] = monthData.productivity;
    }
    return arr;
  }

  updateLanguage(chart, lang) {
    this.qualityProductivityChart.destroy();
    this.drawChart();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event) {
    this.qualityProductivityChart?.resize();
  }
}
