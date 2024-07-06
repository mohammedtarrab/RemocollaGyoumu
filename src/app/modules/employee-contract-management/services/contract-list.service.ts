import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { WindowService } from 'src/app/shared/services/window.service';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { map } from 'rxjs';
import { RangeDatePipe } from 'src/app/shared/pipes/date-range.pipe';
/**
 * Injectable service for managing contracts and exporting the contracts list.
 * This service provides methods for exporting the contracts list, retrieving the contract list based on filtering criteria, and managing contract-related operations.
 */
@Injectable({
  providedIn: 'root',
})
export class ContractListService {
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractList;
  filteredYear: number;

  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService,
    private translate: TranslateService,
    private rangeDate: RangeDatePipe
  ) {}

  /**
   * Exports the contracts list to an Excel file.
   * @param {Date} currentDate - The current date used for naming the exported file.
   */
  public exportContractsList(currentDate) {
    const url = this.apiEndpointsService.createUrl(`employee-contract/contract/export?year=${this.filteredYear}`);
    const options = { observe: 'response', responseType: 'blob' };
    this.apiHttpService.get(url, options).subscribe(res => {
      WindowService.exportExcelFile(
        res,
        this.translate.instant(this.accessTranslation + '.title') +
          ' ' +
          this.rangeDate.transform(currentDate, this.translate.currentLang)
      );
    });
  }

  /**
   * Retrieves the contract list based on filtering criteria.
   * @param {number} year - The year for which the contract list is requested.
   * @param {number} page - The page number for pagination.
   * @param {Object} filterObj - The filter criteria object.
   * @returns {Observable<any>} Observable with the contract list data.
   */
  public getContractList(year, page = 1, filterObj?) {
    let url = this.apiEndpointsService.createUrlWithQueryParameters(
      'employee-contract/contract',
      (qs: QueryStringParameters) => {
        for (let key in filterObj) {
          if (filterObj[key]) {
            qs.push(`filter[${key}]`, `${filterObj[key]}`);
          }
        }
        if (page) qs.push('page', page);

        if (year) {
          qs.push('year', year);
        }
      }
    );
    return this.apiHttpService.get(url).pipe(
      map(res => {
        this.filteredYear = res.date.to.split('-')[0];
        return res;
      })
    );
  }
}
