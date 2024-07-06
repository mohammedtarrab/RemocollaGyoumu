import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { FilterTableService } from 'src/app/shared/services/filter-table.service';
/**
 * Injectable service for filling in contracts and generating contract-related data.
 * This service provides methods for handling contract fill-in, generating individual contracts, and generating multiple contracts.
 */
@Injectable({
  providedIn: 'root',
})
export class FillInContractService {
  contractId: number | null;
  public departments;
  public fillInData = {};

  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService,
    private filterService: FilterTableService
  ) {}

  /**
   * Handles changes in department selection to retrieve job titles.
   * @param {number} departmentId - The ID of the selected department.
   * @returns {Observable<any>} Observable with the API response containing job titles.
   */
  public onDepartmentChange(departmentId: number) {
    const url = this.apiEndpointsService.createUrl(`company-details/department/${departmentId}/job-title`);
    return this.apiHttpService.get(url);
  }

  /**
   * Generates an individual contract for the specified employee and year.
   * @param {number} employeeId - The ID of the employee for whom the contract is generated.
   * @param {number} year - The year for which the contract is generated.
   * @returns {Observable<any>} Observable with the API response for generating the contract.
   */
  public generateContract(employeeId: number, year) {
    const url = this.apiEndpointsService.createUrl(`employee-contract/contract/${employeeId}?year=${year}`);
    return this.apiHttpService.post(url, {});
  }

  /**
   * Generates multiple contracts based on filters and the specified year.
   * @param {any} filterObj - The filter object containing criteria for contract generation.
   * @param {number} year - The year for which contracts are generated.
   * @returns {Observable<any>} Observable with the API response for generating multiple contracts.
   */
  public generateContracts(filterObj, year) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      `employee-contract/contract/all`,
      (qs: QueryStringParameters) => {
        this.filterService.checkDatePicker(filterObj, qs);
        qs.push('year', year);
      }
    );
    return this.apiHttpService.post(url, {});
  }
}
