import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject, map } from 'rxjs';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { Entry } from '../interfaces/entry.interface';
import * as moment from 'moment';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}
  countEntries: number;
  countTasks: number;
  allProjects = [];
  allTasks = [];
  allEntries: Entry[] = [];
  memberId: number = null;
  entryId = new BehaviorSubject<{ id: number; type: 'delete' | 'update'; updatedData?: Entry } | null>(null);

  getProjectManagementList(year?: string, month?: string, page?: number, filterObj?: any) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters('', (qs: QueryStringParameters) => {
      for (let key in filterObj) {
        if (filterObj[key]) {
          qs.push(`filter[${key}]`, `${filterObj[key]}`);
        }
      }
      qs.push('page', page);
      if (year && month) {
        qs.push('month', month);
        qs.push('year', year);
      }
    });
    return this.apiHttpService.get(url);
  }

  getAllEntries(filterUrl: string) {
    return this.apiHttpService.get(filterUrl).pipe(
      map(res => {
        this.allProjects = res.projects;
        this.allTasks = res.tasks;
        return res;
      })
    );
  }

  getAllTasks(filterUrl: string) {
    return this.apiHttpService.get(filterUrl).pipe(
      map(res => {
        this.allProjects = res.projectsDashboard;
        return res;
      })
    );
  }

  getPerformanceStats(year?: number) {
    let url = '';
    if (year) url = this.apiEndpointsService.createUrl(`project-management/team-member/show/employee?year=${year}`);
    else url = this.apiEndpointsService.createUrl(`project-management/team-member/show/employee`);

    return this.apiHttpService.get(url);
  }

  getEntry(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management/entry', [id]);
    return this.apiHttpService.get(url);
  }

  updateEntry(id: number, newEntryData) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management/entry', [id]);
    return this.apiHttpService.put(url, newEntryData);
  }

  deleteEntry(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management/entry', [id]);
    return this.apiHttpService.delete(url);
  }

  deleteTask(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management/task', [id]);
    return this.apiHttpService.delete(url);
  }
  getTaskDetails(id: number, filterObj?) {
    let url: string;
    if (filterObj)
      url = this.apiEndpointsService.createUrlWithQueryParameters(
        `project-management/task/${id}`,
        (qs: QueryStringParameters) => {
          this.checkDatePicker(filterObj?.filter, qs);
        }
      );
    else url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['task', id]);
    return this.apiHttpService.get(url);
  }

  updateTask(id: number, data) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['task', id]);
    if (data.datePickerRange.start) {
      data.datePickerRange.start = this.adjustForTimezone(data.datePickerRange.start);
  }
  if (data.datePickerRange.end) {
      data.datePickerRange.end = this.adjustForTimezone(data.datePickerRange.end);
  }
    return this.apiHttpService.put(url, data);
  }
  adjustForTimezone(date: Date): string {
    const tzOffsetInMilliseconds = date.getTimezoneOffset() * 60000;
    const localISOTime = new Date(date.getTime() - tzOffsetInMilliseconds).toISOString();
    return localISOTime;
}

// adjustForTimezone(date: Date): string {
//   const offset = date.getTimezoneOffset();
//   const adjustedDate = new Date(date.getTime() - offset * 60 * 1000);
//   return adjustedDate.toISOString().split('T')[0];
// }
  getMemberTasks(projectId: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'project',
      projectId,
      'tasks',
    ]);
    return this.apiHttpService.get(url, {
      headers: { skip: 'true' },
    });
  }

  updateTaskProgress(id: number, progress: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['task', id, 'progress']);
    return this.apiHttpService.put(url, { progress }, { headers: { skip: 'true' } });
  }
  checkDatePicker(data, qs) {
    for (let key in data) {
      if (data[key]) {
        if (key == 'datePickerRange') {
          if (!data[key].start || !data[key].end) {
            continue;
          } else {
            qs.push(
              `filter[${key}]`,
              `${moment(data[key].start).format('YYYY-MM-DD')},${moment(data[key].end).format('YYYY-MM-DD')}`
            );
          }
        } else if (data[key] instanceof Date) {
          qs.push(`filter[${key}]`, `${moment(data[key]).format('YYYY-MM-DD')}`);
        } else {
          qs.push(`filter[title]`, `${data[key]}`);
        }
      }
    }
  }
}
