import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import Chart from 'chart.js/auto';
import { M23Chart } from 'src/app/modules/project-management/interfaces/chart.interface';
import { taskStatuses } from 'src/app/modules/project-management/shared/constants/task-statuses';

@Component({
  selector: 'm23-task-status-chart',
  templateUrl: './task-status-chart.component.html',
  styleUrls: ['./task-status-chart.component.scss'],
})
export class TaskStatusChartComponent implements M23Chart {
  @ViewChild('projectTasks') private projectTasks: ElementRef<any>;
  @Input('accessTranslation') accessTranslation: string;
  private data;
  private projectTasksChart;
  private taskStatus = taskStatuses;
  isEmpty: boolean;

  constructor(private translate: TranslateService) {}

  public draw() {
    if (this.projectTasksChart) {
      this.projectTasksChart?.destroy();
    }
    if (!this.isEmpty)
      this.projectTasksChart = new Chart(this.projectTasks.nativeElement, {
        type: 'doughnut',
        data: {
          labels: this.getTranslatedLabels,
          datasets: [
            {
              data: this.getTaskValues,
              backgroundColor: ['#676B6D', '#0275D8', '#F0AD4E', '#5BC0DE', '#5CB85C', '#D9534F'],
            },
          ],
        },
        options: {
          responsive: true,
          aspectRatio: 2.5,
          plugins: {
            tooltip: {
              displayColors: true,
              callbacks: {
                label: context => {
                  return context.raw + '' + this.translate.instant(`${this.accessTranslation}.tasks`);
                },
              },
            },
            title: {
              display: true,
              text: this.translate.instant(this.accessTranslation + '.task-statuses'),
            },
          },
        },
      });
  }
  setData(res) {
    for (let key in res.data?.taskStatuses) {
      if (res.data?.taskStatuses[key] > 0) {
        this.isEmpty = false;
        break;
      }
    }
    this.isEmpty = this.isEmpty === false ? false : true;
    this.data = res.data.taskStatuses;
  }
  destroy() {
    this.projectTasksChart?.destroy();
  }
  resize() {
    this.projectTasksChart?.resize();
  }
  private get getTranslatedLabels() {
    const arr = [];
    this.taskStatus.forEach(e => {
      arr.push(this.translate.instant(this.accessTranslation + '.' + e.name));
    });
    return arr;
  }
  private get getTaskValues() {
    const arr: number[] = [];
    for (const key in this.data) arr.push(this.data[key]);
    return arr;
  }
  updateLang() {
    this.destroy();
    this.draw();
  }
}
