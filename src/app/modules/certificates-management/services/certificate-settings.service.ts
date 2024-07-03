import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

@Injectable({
  providedIn: 'root',
})
export class CertificateSettingsService {
  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}
  /**
   * this method is responsible for getting certificate settings data {categories , subcategories}
   * @param filterData - contains filter forms to filter the response on it
   */
  getCertificateSettings(filterData?) {
    let url;
    if (filterData) {
      url = this.apiEndpointsService.createUrl(`certificates-management/settings?filter[title]=${filterData}`);
    } else {
      url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management', ['settings']);
    }
    return this.apiHttpService.get(url);
  }

  /**
   * this method is responsible for update the category
   * @param id - category id
   * @param data - the new category data
   */
  editCate(id, data) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management', ['settings', id]);
    return this.apiHttpService.put(url, data);
  }

  /**
   * this method is responsible for add category by passing its data
   * @param data - category data
   */
  addCate(data) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management', ['settings']);
    return this.apiHttpService.post(url, data);
  }

  /**
   * this method is responsible for deleting category by passing its id
   * @param id - category id
   * @returns
   */
  deleteCategory(id) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management', ['settings', id]);
    return this.apiHttpService.delete(url);
  }
}
