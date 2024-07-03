import { Injectable } from '@angular/core';
import * as moment from 'moment';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
/**
 * Service for managing Projects management Module lists and related operations.
 */
@Injectable({
  providedIn: 'root',
})
export class M23ListsService {
  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}

  /**
   * Retrieves the closed projects list with optional filters.
   * @param {any} filterObj - The filter parameters object.
   * @param {number} page - The page number for pagination.
   * @returns {Observable<any>} - The observable of the API response.
   */
  getClosedProjectsList(filterObj, page) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/company/project/closed',
      (qs: QueryStringParameters) => {
        this.checkDatePicker(filterObj, qs);
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * Retrieves the projects list with optional filters.
   * @param {any} filterObj - The filter parameters object.
   * @param {number} page - The page number for pagination.
   * @returns {Observable<any>} - The observable of the API response.
   */
  getProjectsList(filterObj, page) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/company/project',
      (qs: QueryStringParameters) => {
        this.checkDatePicker(filterObj, qs);
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * Retrieves the customer projects list with optional filters.
   * @param {any} filterObj - The filter parameters object.
   * @param {number} page - The page number for pagination.
   * @returns {Observable<any>} - The observable of the API response.
   */
  getCustomerProjectsList(filterObj, page) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/customer/project',
      (qs: QueryStringParameters) => {
        this.checkDatePicker(filterObj, qs);
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * Retrieves the customer closed projects list with optional filters.
   * @param {any} filterObj - The filter parameters object.
   * @param {number} page - The page number for pagination.
   * @returns {Observable<any>} - The observable of the API response.
   */
  getCustomerClosedProjectsList(filterObj, page) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/customer/project/closed',
      (qs: QueryStringParameters) => {
        this.checkDatePicker(filterObj, qs);
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * Deletes a company project by ID.
   * @param {number} id - The project ID.
   * @returns {Observable<any>} - The observable of the API response.
   */
  deleteCompanyProject(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['company', 'project', id]);
    return this.apiHttpService.delete(url);
  }

  /**
   * Deletes a project in the customer's list by ID.
   * @param {number} id - The project ID.
   * @returns {Observable<any>} - The observable of the API response.
   */
  deleteCustomerProject(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['customer', 'project', id]);
    return this.apiHttpService.delete(url);
  }

  /**
   * Changes the status of a project by ID.
   * @param {number} status - The new project status.
   * @param {number} id - The project ID.
   * @returns {Observable<any>} - The observable of the API response.
   */
  changeProjectStatus(status: number, id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['project', id]);
    return this.apiHttpService.post(url, { status });
  }

  /**
   * Exports the list of company projects to Excel.
   * @returns {Observable<any>} - The observable of the API response.
   */
  exportCompanyProjectsList() {
    const options = { observe: 'response', responseType: 'blob' };
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'company',
      'project',
      'export-project',
    ]);
    return this.apiHttpService.get(url, options);
  }

  /**
   * Exports the list of customer projects to Excel.
   * @returns {Observable<any>} - The observable of the API response.
   */
  exportCustomerProjectsList() {
    const options = { observe: 'response', responseType: 'blob' };
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'customer',
      'project',
      'export-project',
    ]);
    return this.apiHttpService.get(url, options);
  }

  /**
   * Exports the list of closed company projects to Excel.
   * @returns {Observable<any>} - The observable of the API response.
   */
  exportCompanyClosedProjectsListExcel() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'company',
      'project',
      'export-closed-project',
    ]);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  /**
   * Exports the list of closed customer projects to Excel.
   * @returns {Observable<any>} - The observable of the API response.
   */
  exportCustomerClosedProjectsListExcel() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'customer',
      'project',
      'export-closed-project',
    ]);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  /**
   * Adds a new (Customer / Company) project.
   * @param {any} newProjectData - The data for the new project.
   * @param {number} [saleId] - The sale ID if applicable.
   * @returns {Observable<any>} - The observable of the API response.
   */
  addNewProject(newProjectData, saleId?: number) {
    let url = '';
    if (saleId)
      url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
        'customer',
        'project',
        'sale',
        saleId,
      ]);
    else url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['company', 'project']);
    return this.apiHttpService.post(url, { ...newProjectData });
  }

  /**
   * Checks and formats date picker data for query parameters.
   * @param {any} data - The data object containing date picker information.
   * @param {QueryStringParameters} qs - The query string parameters object.
   */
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
}
