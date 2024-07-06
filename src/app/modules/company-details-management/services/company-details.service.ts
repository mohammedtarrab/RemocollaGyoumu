import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

@Injectable({
  providedIn: 'root',
})
/**
 * this service contains get company details card data method
 */
export class CompanyDetailsService {
  private url = this.apiEndpointsService.createUrl('company-details');
  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}
  /**
   * this method is responsible for getting company details card data
   */
  getAllInfo() {
    return this.apiHttpService.get(this.url);
  }
}
