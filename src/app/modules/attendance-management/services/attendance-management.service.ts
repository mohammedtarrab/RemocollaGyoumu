import { Injectable } from '@angular/core';
import { Observable, Subject, map } from 'rxjs';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { DayReport } from '../../employee-work-management/interfaces/day-report/day-report.interface';
/**
 * Service for managing attendance-related functionality.
 * @description This service provides methods for retrieving attendance lists, exporting attendance data,
 * and managing attendance-related actions such as setting actual arrival/departure times, and editing arrival/departure times.
 */
@Injectable({
  providedIn: 'root',
})
export class AttendanceManagementService {
  /**
   * The selected date in the format 'YYYY-MM-DD'.
   * @type {string}
   */
  date: string;
  /**
   * Subject for handling the departure details of a day report.
   * @type {Subject<DayReport>}
   */
  departure$ = new Subject<DayReport>();
  /**
   * The ID of the Day report.
   * @type {number}
   */
  reportId: number;

  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}

  /**
   * Retrieves the attendance list based on the specified parameters.
   * @param {string} year - The year for the attendance list.
   * @param {string} month - The month for the attendance list.
   * @param {string} day - The day for the attendance list.
   * @param {number} page - The page number for pagination.
   * @param {any} filterObj - The object containing filter parameters.
   * @returns {Observable<any>} An observable of the attendance list response.
   */
  getAttendanceList(year: string, month: string, day: string, page: number, filterObj: any) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters('attendance', qs => {
      if (year) qs.push('year', year);
      if (month) qs.push('month', month);
      if (day) qs.push('day', day);
      if (page) qs.push('page', page);
      for (let key in filterObj) {
        if (filterObj[key]) {
          qs.push(`filter[${key}]`, `${filterObj[key]}`);
        }
      }
    });
    return this.apiHttpService.get(url).pipe(
      map(res => {
        this.date = res.date;
        return res;
      })
    );
  }
  /**
   * Retrieves the report for the current day.
   * @param {boolean} skipLoader - Flag to skip the cloud loader.
   * @returns {Observable<any>} An observable of the today's report response.
   */
  getTodayReport(skipLoader?: boolean) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('attendance', ['today']);
    if (skipLoader) return this.apiHttpService.get(url, { headers: { hideNotification: 'true', skip: 'true' } });
    else return this.apiHttpService.get(url, { headers: { hideNotification: 'true' } });
  }

  /**
   * Exports the attendance list to an Excel file.
   * @returns {Observable<HttpResponse<Blob>>} An observable of the Excel file response.
   */
  exportExcelAttendanceList() {
    const date = this.date.split('-');
    const url = this.apiEndpointsService.createUrl(
      `attendance/export?year=${+date[0]}&month=${+date[1]}&day=${+date[2]}`
    );
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  /**
   * Sets the actual arrival time for the current signed employee.
   * @returns {Observable<any>} An observable of the response.
   */
  setActualArrivalTime() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('attendance', ['actual-arrival']);
    return this.apiHttpService.post(url, '');
  }

  /**
   * Sets the actual departure time for the current signed employee.
   * @returns {Observable<any>} An observable of the response.
   */
  setActualDepartureTime() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('attendance', ['actual-departure']);
    return this.apiHttpService.post(url, '');
  }

  /**
   * Edits the arrival time for the current signed employee.
   * @method
   * @param {any} value - The edited arrival time value.
   * @returns {Observable<any>} An observable of the response.
   */
  editArrivalTime(value) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('attendance', ['edit-arrival']);
    return this.apiHttpService.post(url, { edit_arrival: value });
  }

  /**
   * Edits the departure time for the current signed employee.
   * @param {any} value - The edited departure time value.
   * @returns {Observable<any>} An observable of the response.
   */
  editDepartureTime(value) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('attendance', ['edit-departure']);
    return this.apiHttpService.post(url, { edit_departure: value });
  }
}
