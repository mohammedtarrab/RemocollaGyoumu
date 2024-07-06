import { Component, ElementRef, Input, OnDestroy, SimpleChanges, ViewChild } from '@angular/core';
import { M23ChartMembers } from '../../../interfaces/project-charter.interface';
import Chart from 'chart.js/auto';
import { availableRoutes } from 'src/app/core/constants/routes';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
/**
 * Angular component representing a chart displaying spent hours by project members.
 */
@Component({
  selector: 'app-members-spent-hours-chart',
  templateUrl: './members-spent-hours-chart.component.html',
  styleUrls: ['./members-spent-hours-chart.component.scss'],
})
export class MembersSpentHoursChartComponent implements OnDestroy {
  /**
   * Reference to the HTML canvas element used for the chart.
   * @type {ElementRef<HTMLCanvasElement>}
   */
  @ViewChild('membersChartElement') membersChartElement: ElementRef<HTMLCanvasElement>;
  /**
   * Input property for passing project members chart details.
   * @type {M23ChartMembers[]}
   */
  @Input('projectMembersChartDetails') projectMembersChartDetails: M23ChartMembers[];
  /**
   * Reference to the Chart.js instance for the members chart.
   * @type {any}
   */
  public membersChart: any;
  /**
   * Flag indicating whether all project members have zero spent hours.
   */
  public allHaveZeroSpentHours: boolean = false;
  public accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;
  public totalHours = 0;
  /**
   * Subscription to language change events.
   * @type {Subscription}
   */
  subscription: Subscription;
  /**
   * Labels for the chart.
   * @type {any[]}
   */
  labels: any[];
  /**
   * Array of colors for the chart.
   * @type {string[]}
   */
  colors = [
    '#FF5733',
    '#3498DB',
    '#E74C3C',
    '#1ABC9C',
    '#F1C40F',
    '#2ECC71',
    '#F39C12',
    '#9B59B6',
    '#D35400',
    '#2980B9',
    '#C0392B',
    '#27AE60',
    '#E67E22',
    '#8E44AD',
    '#D35400',
    '#16A085',
    '#F39C12',
    '#8E44AD',
    '#2980B9',
    '#F1C40F',
    '#E74C3C',
    '#2ECC71',
    '#1ABC9C',
    '#3498DB',
    '#FF5733',
    '#9B59B6',
    '#16A085',
    '#F39C12',
    '#27AE60',
    '#3498DB',
    '#E74C3C',
    '#2980B9',
    '#1ABC9C',
    '#8E44AD',
    '#F1C40F',
    '#D35400',
    '#FF5733',
    '#2ECC71',
    '#C0392B',
    '#3498DB',
    '#9B59B6',
    '#E67E22',
    '#16A085',
    '#1ABC9C',
    '#D35400',
    '#8E44AD',
    '#F39C12',
    '#27AE60',
    '#E74C3C',
    '#2980B9',
  ];

  constructor(private translate: TranslateService) {}

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['projectMembersChartDetails'].currentValue) {
      this.allHaveZeroSpentHours = this.projectMembersChartDetails.every(obj => obj.spentHours === 0);
      if (!this.allHaveZeroSpentHours) {
        this.membersChart?.destroy();
        this.drawTeamMembersChart();
        this.subscription = this.translate.onLangChange.subscribe(lang => {
          this.drawTeamMembersChart();
        });
      }
    }
  }

  /**
   * Draws the team members chart using Chart.js.
   */
  drawTeamMembersChart() {
    if (this.membersChart) this.membersChart.destroy();
    this.labels = [];
    this.totalHours = 0;
    const labels = [];
    const spentHours = [];
    const colors = [];

    this.projectMembersChartDetails.map((m, i) => {
      if (m.spentHours) {
        const color = this.colors[i % 50];
        const labelName = m.nameFamilyKanji + ' ' + m.nameKanji;
        labels.push(labelName);
        spentHours.push(m.spentHours);
        colors.push(color);
        this.labels.push({ title: m.nameFamilyKanji + ' ' + m.nameKanji, color: color });
      }
      this.totalHours += m.spentHours;
    });
    // const doughnutText = `${this.projectMembersChartDetails?.length}\t${this.translate.instant(
    //   this.accessTranslation + '.members'
    // )}`;
    this.membersChart = new Chart(this.membersChartElement.nativeElement, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [
          {
            data: spentHours,
            backgroundColor: colors,
          },
        ],
      },
      options: {
        responsive: true,
        aspectRatio: 1,
        plugins: {
          legend: {
            display: false,
          },
        },
      },
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
