import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

@Injectable({
  providedIn: 'root',
})
/**
 * this service contains all API methods for all overtime operation (view,edit,etc...)
 */
export class ViewOvertimeService {
  private showAndUpdateUrl = this.apiEndpointsService.createUrl(`overtime/`);

  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}

  /**
   * this method is responsible for getting overtime data by passing its id
   * @param id - overtime id
   */
  getOvertimeData(id) {
    return this.apiHttpService.get(this.showAndUpdateUrl + id);
  }

  /**
   * this method is responsible for updating overtime data by passing its id and the new data
   * @param id - overtime id
   * @param data - the new overtime data
   */
  updateOvertimeData(id, data) {
    return this.apiHttpService.put(this.showAndUpdateUrl + id, data);
  }
}
