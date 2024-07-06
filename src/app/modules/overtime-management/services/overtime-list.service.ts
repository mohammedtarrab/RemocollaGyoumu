import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { map } from 'rxjs';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { WindowService } from 'src/app/shared/services/window.service';

@Injectable({
  providedIn: 'root',
})

/**
 * this service contains all API methods for overtime list
 */
export class OvertimeListService {
  private accessTranslation = availableRoutes.overtimeManagement + '.' + availableRoutes.overtimeList;
  private monthStart = [];
  start;
  end;
  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService,
    private translate: TranslateService
  ) {}
  /**
   * this method is responsible for getting overtime list data from the backend filtered on year , month , page , and other filter forms stored in filterObj
   * @param year - the year you want to filter on
   * @param month - the month you want to filter on
   * @param page - the page you want to filter on
   * @param filterObj - contains all filter forms and its value
   */
  getOvertimeList(year?: string, month?: string, page?: number, filterObj?: any) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'overtime/overtime-report',
      (qs: QueryStringParameters) => {
        for (let key in filterObj) {
          if (filterObj[key]) {
            qs.push(`filter[${key}]`, `${filterObj[key]}`);
          }
        }
        qs.push('page', page);

        if (year && month) {
          qs.push('month', month);
          qs.push('year', year);
        }
      }
    );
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
   * this method is responsible for confirming the overtime by passing its id
   * @param id - overtime id
   */
  confirmOvertime(id: number) {
    const url = this.apiEndpointsService.createUrl(`overtime/${id}/overtime-confirm`);
    return this.apiHttpService.put(url);
  }

  /**
   * this method is responsible for exporting overtime list to an excel file
   */
  exportOvertimeList() {
    const url = this.apiEndpointsService.createUrl(
      `overtime/export?month=${+this.monthStart[1]}&year=${+this.monthStart[0]}`
    );
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  /**
   * this method is responsible for exporting overtime list hours for particular overtime by passing its id
   * @param id - overtime id
   */
  exportOvertimeListHours(id: number) {
    const url = this.apiEndpointsService.createUrl(`overtime/${id}/export/work-time-type`);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }
}
