import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { WindowService } from 'src/app/shared/services/window.service';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { FilterTableService } from 'src/app/shared/services/filter-table.service';
import { RangeDatePipe } from 'src/app/shared/pipes/date-range.pipe';
/**
 * Injectable service for managing uncontracted employees and exporting related data.
 * This service provides methods for exporting uncontracted employee data and retrieving a list of uncontracted employees based on filters.
 */
@Injectable({
  providedIn: 'root',
})
export class UnContractedListService {
  filteredYear: number;
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.unContractedList;

  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService,
    private translate: TranslateService,
    private filterService: FilterTableService,
    private rangeDatePipe: RangeDatePipe
  ) {}

  /**
   * Exports the list of Uncontracted employees to an Excel file.
   * @param {number} year - The year for which the uncontracted employee list is exported.
   * @param {any} filterObj - The filter object containing criteria for exporting the list.
   * @param {Date} currentDate - The current date used in file naming.
   * @returns {Subscription} Subscription to the API request for exporting the uncontracted employee list.
   */
  public exportUnContractedList(year, filterObj, currentDate) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      `employee-contract/uncontracted/export`,
      (qs: QueryStringParameters) => {
        this.filterService.checkDatePicker(filterObj, qs);
        if (year) {
          qs.push('year', year);
        }
      }
    );
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options).subscribe(res => {
      WindowService.exportExcelFile(
        res,
        this.translate.instant(this.accessTranslation + '.title') +
          ' ' +
          this.rangeDatePipe.transform(currentDate, this.translate.currentLang)
      );
    });
  }

  /**
   * Retrieves a list of Uncontracted employees based on filters and the specified year.
   * @param {number} year - The year for which the Uncontracted employee list is retrieved.
   * @param {number} page - The page number for paginated results.
   * @param {any} filterObj - The filter object containing criteria for retrieving the list.
   * @returns {Observable<any>} Observable with the API response for the list of Uncontracted employees.
   */
  public getUnContractedList(year, page?, filterObj?) {
    let url = this.apiEndpointsService.createUrlWithQueryParameters(
      'employee-contract/uncontracted',
      (qs: QueryStringParameters) => {
        this.filterService.checkDatePicker(filterObj, qs);
        qs.push('page', page);
        if (year) {
          qs.push('year', year);
        }
      }
    );
    return this.apiHttpService.get(url);
  }
}
