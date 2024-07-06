import { Injectable } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { map } from 'rxjs';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
/**
 * Injectable service for managing contract templates.
 * This service provides methods for creating new contract templates, updating contract template data, and retrieving contract template data.
 */
@Injectable({
  providedIn: 'root',
})
export class ContractTemplateService {
  public contractTemplateData: any;
  public templateFormGroup: UntypedFormGroup;

  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}

  /**
   * Creates a new contract template for the specified year.
   * @param {number} lastYear - The last year for which the template is created.
   * @returns {Observable<any>} Observable with the API response.
   */
  public createNewTemplate(lastYear) {
    const url = this.apiEndpointsService.createUrl(`employee-contract/template?year=${lastYear}`);
    return this.apiHttpService.post(url, {});
  }

  /**
   * Updates contract template data for the specified template ID.
   * @param {number} contractTemplateId - The ID of the contract template to be updated.
   * @param {any} data - The data to be updated in the contract template.
   * @returns {Observable<any>} Observable with the API response.
   */
  public updateContractTemplateData(contractTemplateId: number, data: any) {
    const url = this.apiEndpointsService.createUrl(`employee-contract/template/${contractTemplateId}`);
    return this.apiHttpService.put(url, data);
  }

  /**
   * Retrieves contract template data for the specified year, or all templates if no year is provided.
   * @param {number} [year] - The year for which contract template data is requested.
   * @returns {Observable<any>} Observable with the contract template data.
   */
  public getContractTemplateData(year?) {
    let url = this.apiEndpointsService.createUrl('employee-contract/template');
    if (year) {
      url = this.apiEndpointsService.createUrl(`employee-contract/template?year=${year}`);
    }
    return this.apiHttpService.get(url).pipe(
      map(res => {
        this.contractTemplateData = res;
        return res;
      })
    );
  }
}
