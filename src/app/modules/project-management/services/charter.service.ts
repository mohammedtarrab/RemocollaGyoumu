import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';

@Injectable({
  providedIn: 'root',
})
export class CharterService {
  // Project id
  id: number = null;
  canDeleteTeamMember = false;
  canChangeTeamMemberStatus = false;
  canDeleteProject = false;
  canChangeProjectStatus = false;
  isClosedProject = false;
  membersMapIds: Map<any, any> = new Map();
  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}

  getProjectCharter(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['project', id]);
    return this.apiHttpService.get(url);
  }

  updateProjectCharter(id: number, updatedData) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['project', id]);
    return this.apiHttpService.put(url, updatedData);
  }

  getProjectCategories(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'project',
      'categoryDetails',
      id,
    ]);
    return this.apiHttpService.get(url);
  }

  getFilteredCategories(url) {
    return this.apiHttpService.get(url);
  }

  getProjectTeamMembers(id: number, skipHeader = false, typeOfData?: 'inactive' | 'active') {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'project',
      'teamMemberDetails',
      id,
    ]);
    const finalUrl = typeOfData === 'active' ? url + `active=true` : url;
    return this.apiHttpService.get(finalUrl, skipHeader ? { headers: { skip: 'true' } } : '');
  }
  addProjectTeamMembers(id: number, data) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'project',
      'add-team-member',
      id,
    ]);
    return this.apiHttpService.post(url, data);
  }
  addNewCategory(categoryName: string, id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['m23-category', id]);
    return this.apiHttpService.post(url, { name: categoryName });
  }

  editCategory(categoryName: string, id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['m23-category', id]);
    return this.apiHttpService.put(url, { name: categoryName });
  }

  deleteCategory(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['m23-category', id]);
    return this.apiHttpService.delete(url);
  }

  addNewTask(id: number, newTask: Task) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['task', id]);
    return this.apiHttpService.post(url, newTask);
  }

  deleteTeamMember(projectId: number, memberId: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'team-member',
      memberId,
      'project',
      projectId,
    ]);
    return this.apiHttpService.delete(url);
  }

  getHoursSpentChart(id: number, type: 'day' | 'month', date?: { start: string; end: string }) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/project/projectSpentHours/' + id,
      (qs: QueryStringParameters) => {
        qs.push('type', type);
        if (date) {
          qs.push('start', date.start);
          qs.push('end', date.end);
        }
        // if (date) {
        //   qs.push('start', date.start);
        //   qs.push('end', date.end);
        // }
      }
    );
    return this.apiHttpService.get(url);
  }

  changeTeamMemberStatus(memberId: number, projectId: number, status: 1 | 2) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'team-member',
      memberId,
      'project',
      projectId,
      'change-status',
    ]);
    return this.apiHttpService.post(url, { active: status });
  }
  changeAssignedTeamMember(employee: { employeeId: number }, taskId: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'task',
      'change-assigned-employee',
      taskId,
    ]);
    return this.apiHttpService.post(url, employee);
  }
  exportProjectDetails(id: number, start, end) {
    const options = { observe: 'response', responseType: 'blob' };
    if (start && end) {
      const url = this.apiEndpointsService.createUrlWithQueryParameters(
        `project-management/project/export-project-details/${id}`,
        (qs: QueryStringParameters) => {
          qs.push('startDate', start);
          qs.push('endDate', end);
        }
      );
      return this.apiHttpService.get(url, options);
    }
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'project',
      'export-project-details',
      id,
    ]);
    return this.apiHttpService.get(url, options);
  }
}
