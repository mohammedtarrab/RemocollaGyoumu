import { Injectable } from '@angular/core';
import * as moment from 'moment';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

@Injectable({
  providedIn: 'root',
})
export class M23ListsService {
  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}
  getTeamMembersPerformanceList(filterObj, page) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/team-member',
      (qs: QueryStringParameters) => {
        this.checkDatePicker(filterObj, qs);
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }
  getClosedProjectsList(filterObj, page) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/project/closed-project',
      (qs: QueryStringParameters) => {
        this.checkDatePicker(filterObj, qs);
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  getProjectsList(filterObj, page) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/project',
      (qs: QueryStringParameters) => {
        this.checkDatePicker(filterObj, qs);
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  deleteProject(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['project', id]);
    return this.apiHttpService.delete(url);
  }

  changeProjectStatus(status: number, id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['project', id]);
    return this.apiHttpService.post(url, { status });
  }
  /**
   *  this method create url for export in project management
   * @returns request api from type get data
   */
  exportProjectsList() {
    const options = { observe: 'response', responseType: 'blob' };
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'project',
      'export-project',
    ]);
    return this.apiHttpService.get(url, options);
  }
  exportProjectsListSummary() {
    const options = { observe: 'response', responseType: 'blob' };
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'project',
      'export-projects-summary',
    ]);
    return this.apiHttpService.get(url, options);
  }
  // exportM23List() {
  //   const options = { spinner:"true", spinner: 'NoSpinner' };
  //   const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
  //     'project',
  //     'management',
  //     'export-project',
  //   ]);
  //   return this.apiHttpService.get(url, options);
  // }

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
          qs.push(`filter[${key}]`, `${data[key]}`);
        }
      }
    }
  }

  exportClosedProjectsListExcel() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'project',
      'export-closed-project',
    ]);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  exportTeamMembersPerformanceListExcel() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'export-team-member-performance',
    ]);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  addNewProject(newProjectData) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['project']);
    return this.apiHttpService.post(url, { ...newProjectData });
  }
}
