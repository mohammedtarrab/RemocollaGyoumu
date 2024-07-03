import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
/**
 * Service for managing dashboard-related operations and data.
 */
@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  /**
   * BehaviorSubject for handling entry updates and deletions.
   * @type {BehaviorSubject<{ id: number; type: 'delete' | 'update'; updatedData?: Entry } | null>}
   */

  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}

  /**
   * Retrieves member tasks (entries) for a specific project.
   * @param {number} projectId - The project ID.
   * @returns {Observable<any>} - The observable of the API response.
   */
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
}
