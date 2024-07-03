import { Injectable } from '@angular/core';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import * as moment from 'moment';
/** Used as a helper when filter from side panel in app tables */
@Injectable({
  providedIn: 'root',
})
export class FilterTableService {
  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}

  filterTableFields(formValue: {}, action: string, page: number = 1, year?, month?) {
    var num = 0;
    const url = this.apiEndpointsService.createUrlWithQueryParameters(action, (qs: QueryStringParameters) => {
      for (let key in formValue) {
        if (formValue[key]) {
          qs.push(`[${key}]`, `${formValue[key]}`);
          num++;
        }
      }

      qs.push('page', page);
      if (year) qs.push('year', year);
      if (year && month) qs.push('month', month);
    });

    if (num === 0) return this.apiHttpService.get(url);
    else return this.apiHttpService.get(url.split('[').join('filter['));
  }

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
        } else if (data[key] instanceof Date) qs.push(`filter[${key}]`, `${moment(data[key]).format('YYYY-MM-DD')}`);
        else qs.push(`filter[${key}]`, `${data[key]}`);
      }
    }
  }
}
