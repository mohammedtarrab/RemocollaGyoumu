import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { Response } from 'src/app/shared/interfaces/response.interface';
import { SalaryReport, SalaryResponse } from '../interfaces/salary-report.interface';

/**
 * Service responsible for managing salary-related data and interactions with the backend.
 */
@Injectable({
  providedIn: 'root',
})
export class SalaryManagementService {
  /** Array representing the start month of the salary report. */
  monthStart: number[] = [];
  /** Start date of the salary report. */
  start: string;
  /** End date of the salary report. */
  end: string;

  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}

  /**
   * Retrieves the list of salary reports based on the specified filter.
   * @param {string} [year] The year for which the salary reports are requested.
   * @param {string} [month] The month for which the salary reports are requested.
   * @param {number} [page] The page number for paginated results.
   * @param {*} [filterObject] Object containing filter parameters.
   * @returns {Observable<SalaryResponse>} Observable containing the salary report response.
   */
  getSalaryReports(year?: string, month?: string, page?: number, filterObject?: any): Observable<SalaryResponse> {
    const url = this.apiEndpointsService.createUrlWithQueryParameters('salary-management/salary-report', qs => {
      for (let obj in filterObject) if (filterObject[obj]) qs.push(`filter[${obj}]`, filterObject[obj]);
      if (month) qs.push('month', month);
      if (year) qs.push('year', year);
      if (page) qs.push('page', page);
    });

    return this.apiHttpService.get(url).pipe(
      map(res => {
        this.monthStart = res.monthStart.split('-');
        this.start = res.monthStart;
        this.end = res.monthEndDate;
        return res;
      })
    );
  }

  /**
   * Retrieves a specific salary report by its ID.
   * @param {number} id The ID of the salary report.
   * @returns {Observable<Response<SalaryReport>>} Observable containing the salary report response.
   */
  getSalaryReport(id: number): Observable<Response<SalaryReport>> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('salary-management', ['salary-report', id]);
    return this.apiHttpService.get(url);
  }

  /**
   * Saves the changes made to a salary report.
   * @param {*} value The updated salary report data.
   * @param {number} id The ID of the salary report.
   * @returns {Observable<any>} Observable containing the response of the save operation.
   */
  saveSalaryReport(value, id: number): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('salary-management', ['salary-report', id]);
    return this.apiHttpService.put(url, value);
  }

  /**
   * Exports the salary report data to an Excel file.
   * @returns {Observable<any>} Observable containing the response of the export operation.
   */
  exportExcel(): Observable<any> {
    const url = this.apiEndpointsService.createUrl(
      `salary-management/export?year=${+this.monthStart[0]}&month=${+this.monthStart[1]}`
    );
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }
}
