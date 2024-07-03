import { Injectable } from '@angular/core';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { Certificate } from '../interfaces/certificate.interface';
import * as moment from 'moment';
import { AbstractControl, ValidationErrors } from '@angular/forms';
import { Observable, catchError, delay, distinctUntilChanged, map, of, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CertificateManagementService {
  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}
  /**
   * this method is responsible for getting certificate list data from the backend
   * @param page - The page number on which the data will be filtered
   * @param filterObj - contains all the filter forms to filter the response data
   */
  getCertificateManagementList(page?: number, filterObj?: any) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'certificates-management/certificates',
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

  /**
   * this method is responsible for adding adding certificate to the certificates list
   * @param data - the certificate data you want to add
   */
  addCertificate(data: Certificate<number>) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management/certificates');
    return this.apiHttpService.post(url, { ...data, categoryId: data.category, subCategoryId: data.subCategory });
  }

  /**
   * this method is responsible for getting subcategories that belong to the selected main category
   * @param id - the id of the selected main category
   */
  filterSubCategory(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management/certificates', [
      'category',
      id,
    ]);
    return this.apiHttpService.get(url, { headers: { skip: 'true' } });
  }

  /**
   * this method is responsible for getting all the employees that don't have certificate
   * @param isPagination - this property is responsible for if you want pagination or not
   */
  getAllEmployees(isPagination?) {
    let url;
    if (isPagination)
      url = this.apiEndpointsService.createUrl('certificates-management/assign-certificates/employees?page=1');
    else
      url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management', [
        'assign-certificates',
        'employees',
      ]);
    return this.apiHttpService.get(url);
  }

  /**
   * this method is responsible for getting employees belonging to particular certificate
   * @param id - certificate id
   */
  getCertificatesEmployees(id) {
    const url = this.apiEndpointsService.createUrl(
      `certificates-management/assign-certificates/certificate/${id}?page=1`
    );
    return this.apiHttpService.get(url);
  }

  /**
   * this method is responsible for getting certificates belonging to particular employee
   * @param id - employee id
   */
  getEmployeeCertificates(id) {
    const url = this.apiEndpointsService.createUrl(`certificates-management/assign-certificates/employee/${id}?page=1`);
    return this.apiHttpService.get(url);
  }

  /**
   * this method is responsible for updating the current certificate by passing certificate id and the new data
   * @param id - certificate id
   */
  updateCertificate(id: number, data) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management', ['certificates', id]);
    return this.apiHttpService.put(url, data);
  }

  /**
   * this method is responsible for assigning particular certificate to a number of employees
   * @param certificateId - certificate id you want to assign the employees into it
   * @param data - contains {employee id , certificate number , obtain date }
   * @param filterObj - is used to paginate and search on the employees
   */
  assignCertificate(certificateId, data, filterObj?) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'certificates-management/assign-certificates/assign/' + certificateId,
      (qs: QueryStringParameters) => {
        if (filterObj) qs.push('page', filterObj.current_page);
      }
    );
    return this.apiHttpService.post(url, data);
  }

  /**
   * this method is responsible for deleting a particular certificate by passing its id
   * @param id - certificate id
   */
  deleteCertificate(id) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management', ['certificates', id]);
    return this.apiHttpService.delete(url);
  }

  /**
   * this method is responsible getting a specific certificate details by passing its id
   * @param id - certificate id
   * @param filterObj - contains all the pagination and the filter declarations
   */
  getCertificateDetails(id: number, filterObj) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'certificates-management/certificates/' + id,
      (qs: QueryStringParameters) => {
        this.checkDatePicker(filterObj.filter, qs);
        qs.push('page', filterObj.current_page);
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * this method is responsible for getting to be expired list data from the backend
   * @param page - The page number on which the data will be filtered
   * @param filterObj - contains all the filter forms to filter the response data
   */
  getToBeExpiredList(page?: number, filterObj?: any) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'certificates-management/to-be-expired-list',
      (qs: QueryStringParameters) => {
        this.checkDatePicker(filterObj, qs);
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * this method is responsible for renewing the expired certificate
   * @param id - certificate id
   * @param data - the new data {obtain date , certificate number }
   * @param paginationConfig - contains all the filter and the pagination declarations
   */
  renewCertificate(id: number, data, paginationConfig?) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      `certificates-management/to-be-expired-list/renew-certificate/${id}`,
      (qs: QueryStringParameters) => {
        for (let key in paginationConfig?.filter) {
          if (paginationConfig.filter[key]) {
            qs.push(`filter[${key}]`, `${paginationConfig.filter[key]}`);
          }
        }
        qs.push('page', paginationConfig.current_page);
      }
    );
    return this.apiHttpService.put(url, data);
  }

  /**
   * this method is responsible for unassign employee with certificate by passing certificate id and employee id
   * @param id - certificate id
   * @param employeeId - employee id
   */
  unassignEmployee(id, employeeId) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management', [
      'assign-certificates',
      'unassign',
      id,
    ]);
    return this.apiHttpService.post(url, { employeeId });
  }

  /**
   * this method is responsible for updating a particular certificate that belongs to employee by passing certificate id and employee id and the new data
   * @param id - certificate id
   * @param employeeId - employee id
   * @param data - contains {obtain date , certificate number}
   */
  updateEmployeeCertificate(id, employeeId, data) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management', [
      'assign-certificates',
      'update-assigned-certificate',
      id,
    ]);
    return this.apiHttpService.put(url, { ...data, employeeId });
  }

  /**
   * this method is responsible for getting certificate matrix list
   * @param filterObj - contains all the filter forms to filter the response data
   */
  getCertificatesMatrix(filterObj) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'certificates-management/certificate-matrix',
      (qs: QueryStringParameters) => {
        this.checkDatePicker(filterObj.filter, qs);
        qs.push('page', filterObj.current_page);
      }
    );
    return this.apiHttpService.get(url);
  }
  /**
   * this method is responsible for assigning multiple certificates into particular employee
   * @param data - certificates array
   */
  assignMultipleCertificates(data) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management', [
      'assign-certificates',
      'assign-multi',
    ]);
    return this.apiHttpService.post(url, data);
  }

  /**
   * this method is responsible for exporting certificates list into excel file
   */
  exportCertificatesList() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management', [
      'certificates',
      'export',
    ]);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  /**
   * this method is responsible for exporting to be expired list into excel file
   */
  exportToBeExpiredList() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management', [
      'to-be-expired-list',
      'export',
    ]);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  /**
   * this method is responsible for exporting to certificates matrix list into excel file
   */
  exportCertificatesMatrix() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management', ['certificate-matrix']);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  /**
   * this method is responsible for validate certificate number by checking if the number exists or not in the backend
   */
  certificateNumberValidatorService() {
    return (control: AbstractControl): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> => {
      const certificateNumber = control.value;
      const url = this.apiEndpointsService.createUrlWithPathVariables('certificates-management', [
        'assign-certificates',
        'check-certificate-number',
      ]);
      return of(control.value).pipe(
        delay(2000),
        distinctUntilChanged(),
        switchMap(() => {
          return this.apiHttpService
            .post(url, { certificateNumber: certificateNumber }, { headers: { skip: 'true' } })
            .pipe(
              map(response => {
                return null;
              }),
              catchError(error => {
                if (error.status === 422) {
                  control.markAsTouched();
                  if (control.value == 0) return of({ certificateNumberExists: true });
                  return of({ emailExists: true });
                } else return of({ somethingWentWrong: true });
              })
            );
        })
      );
    };
  }

  /**
   * this method is responsible for checking if datePickerRange exists or is valid and push it to the url as query param
   * @param data - the filter object
   * @param qs - query param array
   */
  checkDatePicker(data, qs) {
    for (let key in data) {
      if (data[key]) {
        if (key == 'datePickerRange') {
          if (!data[key].start || !data[key].end) {
            continue;
          } else {
            qs.push(
              `filter[${key}]`,
              `${moment(data[key].start).format('YYYY-MM-DD')},${moment(data[key].end).format('YYYY-MM-DD')}`
            );
          }
        } else if (data[key] instanceof Date) {
          qs.push(`filter[${key}]`, `${moment(data[key]).format('YYYY-MM-DD')}`);
        } else {
          qs.push(`filter[${key}]`, `${data[key]}`);
        }
      }
    }
  }
}
