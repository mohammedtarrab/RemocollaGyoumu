import { Injectable } from '@angular/core';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
/**
 * Folders Service responsible for proviging folder Endpoints list.
 */
@Injectable({
  providedIn: 'root',
})
export class FoldersListService {
  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}

  getFolders(filterObj, page) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'accounting-material/folder',
      (qs: QueryStringParameters) => {
        for (let key in filterObj) {
          if (filterObj[key]) {
            qs.push(`filter[${key}]`, `${filterObj[key]}`);
          }
        }
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  addFolder(data) {
    const url = this.apiEndpointsService.createUrl('accounting-material/folder');
    return this.apiHttpService.post(url, data);
  }

  updateFolder(id: number, data) {
    const url = this.apiEndpointsService.createUrl(`accounting-material/folder/${id}`);
    return this.apiHttpService.put(url, data);
  }

  deleteFolder(id: number) {
    const url = this.apiEndpointsService.createUrl(`accounting-material/folder/${id}`);
    return this.apiHttpService.delete(url);
  }

  exportFoldersListExcel() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('accounting-material', ['folder', 'export-folder']);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }
}
