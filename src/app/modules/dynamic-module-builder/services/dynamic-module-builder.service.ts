import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { map, Observable } from 'rxjs';
// import { availableRoutes } from 'src/app/core/constants/routes';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { Response } from 'src/app/shared/interfaces/response.interface';
import { DynamicTable } from '../interfaces/dynamic-table.interface';

@Injectable({
  providedIn: 'root',
})
export class DynamicModuleBuilderService {
  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService,
    private translate: TranslateService
  ) {}

  getTables(): Observable<Response<DynamicTable[]>> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('dynamic-module-builder', ['tables']);

    return this.apiHttpService.get(url);
  }
  getTableDetails(id: number): Observable<Response<DynamicTable>> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('dynamic-module-builder', ['table', id]);

    return this.apiHttpService.get(url);
  }
}
