import { EventEmitter, Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ProjectCharter } from '../interfaces/project-charter.interface';
/**
 * Service for managing project charters and related operations.
 */
@Injectable({
  providedIn: 'root',
})
export class CharterService {
  /**
   * Project id.
   */
  id: number = null;
  /**
   * Color associated with the project.
   */
  color: string;
  /**
   * Status of the project.
   */
  projectStatus: number;
  /**
   * Map of member IDs associated with the project.
   * @type {Map<any, any>}
   */
  membersMapIds = new Map();
  /**
   * Event emitter for triggering project details refresh.
   * @type {EventEmitter<'ignore' | 'refresh' | ''>}
   */
  triggerProjectDetails: EventEmitter<'ignore' | 'refresh' | ''> = new EventEmitter<''>();

  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}

  /**
   * Retrieves the project charter by ID.
   * @param {number} id - The project ID.
   * @returns {Observable<any>} - The observable of the API response.
   */
  getProjectCharter(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['company', 'project', id]);
    return this.apiHttpService.get(url);
  }

  /**
   * Retrieves the customer project charter by ID.
   * @param {number} id - The project ID.
   * @returns {Observable<any>} - The observable of the API response.
   */
  getCustomerProjectCharter(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['customer', 'project', id]);
    return this.apiHttpService.get(url);
  }

  /**
   * Updates the project charter.
   * @param {number} id - The project ID.
   * @param {ProjectCharter} updatedData - The updated project charter data.
   * @returns {Observable<any>} - The observable of the API response.
   */
  updateProjectCharter(id: number, updatedData: ProjectCharter) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['company', 'project', id]);
    return this.apiHttpService.put(url, updatedData);
  }

  /**
   * Adds project team members.
   * @param {number} id - The project ID.
   * @param {any[]} teamMembers - Array of team members.
   * @param {boolean} [isEdit=false] - Indicates whether it's an edit operation.
   * @returns {Observable<any>} - The observable of the API response.
   */
  addProjectTeamMembers(id: number, teamMembers: any[], isEdit = false) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'team-member',
      'project',
      id,
    ]);
    return this.apiHttpService.post(url + `?edit=${isEdit}`, { teamMembers });
  }

  /**
   * Deletes a team member from the project.
   * @param {number} projectId - The project ID.
   * @param {number} memberId - The member ID.
   * @returns {Observable<any>} - The observable of the API response.
   */
  deleteTeamMember(projectId: number, memberId: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'team-member',
      memberId,
      'project',
      projectId,
    ]);
    return this.apiHttpService.delete(url);
  }

  /**
   * Retrieves the spent hours chart for the project.
   * @param {number} id - The project ID.
   * @param {'day' | 'month'} type - The type of chart ('day' or 'month').
   * @param {{ start: string; end: string }} [date] - Optional date range.
   * @returns {Observable<any>} - The observable of the API response.
   */
  getHoursSpentChart(id: number, type: 'day' | 'month', date?: { start: string; end: string }) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/project/projectSpentHours/' + id,
      (qs: QueryStringParameters) => {
        qs.push('type', type);
        if (date) {
          qs.push('start', date.start);
          qs.push('end', date.end);
        }
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * Changes the status of a team member.
   * @param {number} memberId - The member ID.
   * @param {number} projectId - The project ID.
   * @param {1 | 2} status - The new status (1 for active, 2 for inactive).
   * @returns {Observable<any>} - The observable of the API response.
   */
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
  changeTecrisStatus(memberId: number, projectId: number, status: 0 | 1) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'team-member',
      memberId,
      'project',
      projectId,
      'change-tecris',
    ]);
    return this.apiHttpService.post(url, { tecris: status });
  }

  /**
   * Changes the status of the project.
   * @param {number} projectId - The project ID.
   * @param {number} status - The new project status.
   * @returns {Observable<any>} - The observable of the API response.
   */
  changeProjectStatus(projectId: number, status: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['project', projectId]);
    return this.apiHttpService.patch(url, { status });
  }
  exportFoldersListExcel(projectId: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'company',
      'project',
      'export-project-details',
      projectId,
    ]);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }
}
