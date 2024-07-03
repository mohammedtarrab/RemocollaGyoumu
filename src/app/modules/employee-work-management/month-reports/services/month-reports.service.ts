import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { Subject, map } from 'rxjs';
import * as moment from 'moment';

interface Date {
  year: number;
  month: number;
}
@Injectable({
  providedIn: 'root',
})
export class MonthReportService {
  monthReports = [];
  dayReports = [];
  attendanceStatus: string[] = ['working', 'paid-holiday', 'sub-national-holiday', 'absence', 'sub-holiday'];
  clearData = new Subject<boolean>();
  firstTime: boolean = true;
  attendanceData;
  projects;
  employeeId;
  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}
  /**
   * this method is responsible for checking if datePickerRange exists or is valid and push it to the url as query param
   * @param data - the filter object
   * @param qs - query param array
   */
  formatDate(date) {
    return moment(date).format('YYYY-MM-DD');
  }

  processDate(key, date, qs) {
    if (date) {
      qs.push(`filter[${key}]`, this.formatDate(date));
    }
  }

  isJsonString(str: string) {
    try {
      JSON.parse(str);
    } catch (e) {
      return false;
    }
    return true;
  }
  checkDatePicker(objRout, qs) {
    if (objRout) {
      for (let key in objRout) {
        const valueOfKey = objRout[key];
        if (key === 'employee_id') {
          if (valueOfKey) {
            qs.push(`filter[${key}]`, `${valueOfKey}`);
          }
        } else if (this.isJsonString(valueOfKey)) {
          {
            const fromToDateString = valueOfKey;
            const fromToDate = JSON.parse(fromToDateString);
            qs.push(`filter[${key}]`, `${this.formatDate(fromToDate.start)},${this.formatDate(fromToDate.end)}`);
          }
        } else if (valueOfKey.start && valueOfKey.end) {
          qs.push(`filter[${key}]`, `${this.formatDate(valueOfKey.start)},${this.formatDate(valueOfKey.end)}`);
        }

      }
    }
  }

  getMyMonthReports(filterObj: any) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters('employee-time/annual-report', qs => {
      this.checkDatePicker(filterObj, qs);
    });
    return this.apiHttpService.get(url);
  }
  /**
   * To get the  Month hours chart data (this endpoint used in month reports"chart tab")
   * @param id This is for know the month report
   * @returns Observable to subscribe
   */
  getTasks(id: number) {
    const url = this.apiEndpointsService.createUrl(`employee-time/month-report/${id}/tasks`);
    return this.apiHttpService.get(url);
  }

  getMonthReportSummary(id: number) {
    const url = this.apiEndpointsService.createUrl(`employee-time/month-report/${id}`);
    return this.apiHttpService.get(url);
  }

  getMonthSummary(id: number) {
    const url = this.apiEndpointsService.createUrl(`employee-time/month-report/${id}/summary`);
    return this.apiHttpService.get(url);
  }

  /**
   * Endpoint for fetch the attendance chart.
   * @param employeeId id of the employee that we'll get his month data chart.
   * @param fromDate From date filter.
   * @param toDate To date filter.
   * @returns new suitable shape of data for show it and fill it in the chart.
   */
  attendanceChart(employeeId, date: any) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'employee-time/annual-report/attendance-chart',
      qs => {
        if (date?.from && date.to) qs.push('filter[fromToDate]', `${date.from}-1,${date.to}-1`);
        if (employeeId) qs.push('filter[employee_id]', employeeId);
      }
    );
    return this.apiHttpService.get(url).pipe(
      map(({ attendance }) => {
        const newData = {
          months: [],
          overtime: [],
          absence: [],
        };
        attendance.forEach(({ month, overtime_hours, absence_count }) => {
          newData['months'].push(month);
          newData['overtime'].push(overtime_hours);
          newData['absence'].push(absence_count);
        });
        return newData;
      })
    );
  }

  /**
   * Endpoint for fetch the projects chart.
   * @param employeeId id of the employee that we'll get his month data chart.
   * @param fromDate From date filter.
   * @param toDate To date filter.
   * @returns new suitable shape of data for show it and fill it in the chart.
   */
  projectsChart(employeeId, date: any) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters('employee-time/annual-report/project', qs => {
      if (date.from && date.to) qs.push('filter[fromToDate]', `${date.from}-1,${date.to}-1`);
      if (employeeId) qs.push('filter[employee_id]', employeeId);
    });
    return this.apiHttpService.get(url).pipe(
      map(data => {
        const newData = { projectsHours: [], projectsName: [] };
        data.projects.forEach(element => {
          newData['projectsName'].push(element.name);
          newData['projectsHours'].push(element.hours);
        });
        return { ...data, ...newData };
      })
    );
  }
}
