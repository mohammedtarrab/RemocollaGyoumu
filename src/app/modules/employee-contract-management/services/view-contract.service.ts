import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
/**
 * Injectable service for viewing and managing contract data.
 * This service provides methods for retrieving contract data, changing contract status, and updating contract information.
 */
@Injectable({
  providedIn: 'root',
})
export class ViewContractService {
  public contractData: any;
  public contractID: number | string = -1;
  public date: any;

  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}

  /**
   * Retrieves contract data by contract ID.
   * @param {number} contractId - The ID of the contract to retrieve.
   * @returns {Observable<any>} Observable with the API response for the contract data.
   */
  public getContractData(contractId: number) {
    const url = this.apiEndpointsService.createUrl(`employee-contract/contract/${contractId}`);
    return this.apiHttpService.get(url).pipe(
      map(res => {
        this.contractData = res.contract;
        this.contractData['logo'] = res.logo;
        this.date = res.date;
        return res.contract;
      })
    );
  }

  /**
   * Changes the status of the contract.
   * @param {number} contractId - The ID of the contract for which the status is changed.
   * @param {any} data - The data containing the new status information.
   * @returns {Observable<any>} Observable with the API response for changing the contract status.
   */
  public changeContractStatus(contractId: number, data: any) {
    const url = this.apiEndpointsService.createUrl(`employee-contract/contract/${contractId}/change-status`);
    return this.apiHttpService.post(url, data);
  }

  /**
   * Updates contract information.
   * @param {number} contactId - The ID of the contract to update.
   * @param {any} data - The updated data for the contract.
   * @returns {Observable<any>} Observable with the API response for updating the contract.
   */
  public updateContract(contactId: number, data: any) {
    const url = this.apiEndpointsService.createUrl(`employee-contract/contract/${contactId}`);
    return this.apiHttpService.put(url, data);
  }
}
