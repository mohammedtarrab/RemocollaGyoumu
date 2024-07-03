import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
/**
 * This service provides methods and properties related to editing contracts, including handling department changes,
 * storing contract ID, departments, and contract data for editing.
 */
@Injectable({
  providedIn: 'root',
})
export class EditContractService {
  public contractId: number;
  public departments;
  public editContractData = {};

  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}

  /**
   * Fetches job titles based on the provided department ID.
   * @param {number} departmentId - ID of the selected department.
   * @returns {Observable<any>} - Observable containing the list of job titles for the specified department.
   */
  public onDepartmentChange(departmentId: number) {
    const url = this.apiEndpointsService.createUrl(`company-details/department/${departmentId}/job-title`);
    return this.apiHttpService.get(url);
  }
}
