import { Injectable } from '@angular/core';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

@Injectable({
  providedIn: 'root',
})

export class KnowledgeBaseManagementService {
  private accessTranslation = availableRoutes;
  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ){};
    getKnowledgeBaseManagementList(year?: string, month?: string, page?: number, filterObj?: any) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      '',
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
    return this.apiHttpService.get(url)
  }

}
