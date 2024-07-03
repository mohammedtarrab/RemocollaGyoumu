import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { CompanyDetails } from '../interfaces/companyDetails.interface';

@Injectable({
  providedIn: 'root',
})
/**
 * this service contains company details API methods
 */
export class CompanyDetailsCardService {
  public editMode = new BehaviorSubject<boolean>(false);
  public companyDetails = new BehaviorSubject<CompanyDetails>(null);
  private url = this.apiEndpointsService.createUrl('company-details');
  private filesUrl = this.apiEndpointsService.createUrl('company-details/addFiles');
  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}
  // addFile(data) {
  //   return this.apiHttpService.post(this.filesUrl, data);
  // }
  /**
   * this method is responsible for uploading the company logo by calling backend API
   * @param formData - contains the company logo
   */
  uploadFile(formData) {
    const url = this.apiEndpointsService.createUrl('uploadImage');
    return this.apiHttpService.post(url, formData);
  }
  /**
   * this method is responsible for adding or updating the details in company details card
   * @param data - the new data
   */
  addDetails(data) {
    return this.apiHttpService.post(this.url, {
      ...data,
    });
  }
  /**
   * this method is responsible for getting address by calling backend API
   * @param zip_form - zip code that you want to filter on
   */
  getAddress(zip_form) {
    const url = this.apiEndpointsService
      .createUrlWithQueryParameters('address/index', (qs: QueryStringParameters) => {
        qs.push(`[zip_code]`, `${zip_form}`);
      })
      .split('?')
      .join('?filter');
    return this.apiHttpService.get(url, { headers: { skip: 'true' } });
  }
}
