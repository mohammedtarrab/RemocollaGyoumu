import { Component, OnInit, OnDestroy } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { pagination } from 'src/app/core/constants/pagination';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { QueryParams } from 'src/app/shared/interfaces/query.interface';
import { Task } from '../../../interfaces/task.interface';
import { DashboardService } from '../../../services/dashboard.service';
import { CustomLoaderService } from 'src/app/shared/services/custom-loader.service';
import { M23SharedService } from '../../../services/m23-shared.service';

@Component({
  selector: 'app-my-tasks',
  templateUrl: './my-tasks.component.html',
  styleUrls: ['./../projects-dashboard.component.scss'],
  providers: [CustomLoaderService],
})
export class MyTasksComponent implements OnInit, OnDestroy {
  searchControl: UntypedFormControl = this.fb.control(null);
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsDashboard;
  paginationConfig: QueryParams = { current_page: 1, last_page: 1 };
  memberTasks: Task[];
  response = [];
  isLoading = false;
  page = 1;
  priorities: { high: number; low: number; normal: number } = null;
  tasksUrl = '';
  memberId!: string;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private fb: UntypedFormBuilder,
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService,
    private dashboardService: DashboardService,
    private customLoaderService: CustomLoaderService,
    private m23SharedService: M23SharedService
  ) {}

  listOfInputs = {
    project: { name: 'project-name', type: 'input', control: 'projectName' },
    status: {
      name: 'task-status',
      type: 'enum',
      control: 'status',
      data: [
        { value: 1, key: 'initiated' },
        { value: 2, key: 'in-progress' },
        { value: 3, key: 'pending' },
        { value: 4, key: 'completed' },
        { value: 5, key: 'accepted' },
        { value: 6, key: 'canceled' },
      ],
      translate: true,
    },
    priority: {
      name: 'priority',
      type: 'enum',
      control: 'priority',
      data: [
        { value: 1, key: 'low' },
        { value: 2, key: 'normal' },
        { value: 3, key: 'high' },
      ],
      translate: true,
    },
    datePickerRange: { name: 'date-range', type: 'date_picker_range', control: 'datePickerRange' },
  };

  ngOnInit(): void {
    this.memberId = this.dashboardService.memberId ? `/${this.dashboardService.memberId}` : '';
    this.tasksUrl = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/dashboard/tasks' + this.memberId,
      (qs: QueryStringParameters) => {
        qs.push('limit', pagination.gridLimit);
      }
    );
    this.getAllMemberTasks();
    this.m23SharedService.newTimerEntry.subscribe(res => {
      if (res?.task) {
        const index = this.memberTasks.findIndex(el => el.id === res.task.id);
        this.memberTasks[index] = { ...this.memberTasks[index], ...res?.task };
      }
    });
  }

  ngOnDestroy(): void {
    this.dashboardService.countTasks = null;
  }

  getAllMemberTasks() {
    this.dashboardService.getAllTasks(this.tasksUrl).subscribe(res => {
      this.memberTasks = this.response = res.tasks;
      this.priorities = { high: res.high, low: res.low, normal: res.normal };
      this.dashboardService.countTasks = res?.countTasks;
    });
  }

  searchTaskName(text: string) {
    this.customLoaderService.showLoader();
    this.searchControl.setValue(text);
    this.page = 1;
    if (this.paginationConfig.filter) this.paginationConfig.filter.name = text;
    this.getSearchedTasks().subscribe(list => {
      this.customLoaderService.hideLoader();
      this.memberTasks = list?.tasks;
      this.response = list?.tasks;
      this.dashboardService.countTasks = list.countTasks;
    });
  }

  getSearchedTasks() {
    this.tasksUrl = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/dashboard/tasks' + this.memberId,
      (qs: QueryStringParameters) => {
        const filter = this.paginationConfig.filter;
        if (filter) {
          qs.push('limit', pagination.gridLimit);
          qs.push('page', 1);
          for (const key in filter) {
            if (filter[key] && typeof filter[key] !== 'object') {
              qs.push(`filter[${key}]`, filter[key]);
            } else if (key === 'datePickerRange' && filter[key].start && filter[key].end)
              qs.push(
                `filter[${key}]`,
                `${this.simplifyDate(filter[key].start)},${this.simplifyDate(filter[key].end)}`
              );
          }
        } else if (this.searchControl.value) {
          qs.push('filter[name]', this.searchControl.value);
        }
      }
    );
    return this.apiHttpService.get(this.tasksUrl, {
      headers: { skip: 'true' },
    });
  }

  onScroll(e) {
    if (this.response.length < pagination.gridLimit) return;

    if (!this.isLoading) {
      this.isLoading = true;
      this.tasksUrl = this.apiEndpointsService.createUrlWithQueryParameters(
        'project-management/dashboard/tasks' + this.memberId,
        (qs: QueryStringParameters) => {
          qs.push('limit', pagination.gridLimit);
          qs.push('page', ++this.page);
        }
      );
      this.apiHttpService
        .get(this.tasksUrl, {
          headers: { skip: 'true' },
        })
        .subscribe({
          next: res => {
            this.memberTasks = [...this.memberTasks, ...res.tasks];
            this.response = res.tasks;
            this.isLoading = false;
          },
          error: error => {
            this.isLoading = false;
          },
        });
    }
  }

  updateFilter(e) {
    this.catchFilterData(e?.formValue);
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/dashboard/tasks' + this.memberId,
      (qs: QueryStringParameters) => {
        const filter = this.paginationConfig.filter;
        qs.push('limit', pagination.gridLimit);
        qs.push('page', 1);
        for (const key in filter) {
          if (filter[key] && typeof filter[key] !== 'object') {
            qs.push(`filter[${key}]`, filter[key]);
          } else if (key === 'datePickerRange' && filter[key].start && filter[key].end)
            qs.push(`filter[${key}]`, `${this.simplifyDate(filter[key].start)},${this.simplifyDate(filter[key].end)}`);
        }
      }
    );
    this.tasksUrl = url;
    this.getAllMemberTasks();
  }

  catchFilterData(formValue) {
    this.paginationConfig.filter = { ...formValue, name: this.searchControl.value };
    this.paginationConfig = { ...this.paginationConfig, reset: true, current_page: 1 };
  }

  simplifyDate(inputDateString: Date): string {
    return moment(inputDateString).format('YYYY-MM-DD');
  }

  catchSelectedTask(selectedTask: { id: number; type: string }) {
    const index = this.memberTasks.findIndex(task => {
      return task.id === selectedTask.id;
    });
    this.memberTasks.splice(index, 1);
  }
  viewTaskDetails = task => {
    this.router.navigate([task?.id], { relativeTo: this.route });
  };
}
