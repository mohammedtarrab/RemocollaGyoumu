import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { ApiEndpointsService } from '../../../../core/services/api-endpoints.service';
import { EmployeeContact } from '../../components/employee-address-book/employee-contact.interface';
import { EmployeeInsuranceList } from '../../components/employee-insurance-ledger/employee-insurance.interface';
import { EmployeeProfileDetails } from '../../components/employee-personal-details/interfaces/employee-personal.interface';
import { EmployeeList } from '../../components/employees-list/employee-list.interface';
import { EpmResponse } from '../interfaces/epm-response.interface';
/**
 * Provides all the module needed endpoints and helping enums. 
 */
@Injectable({
  providedIn: 'root',
})
export class EmployeeManagementService {
  employeeDetails = new BehaviorSubject<EmployeeProfileDetails>(null);
  exportPages = [
    'export-employees-profiles-list',
    'export-employees-contact-details-list',
    'export-employees-insurances-details-list',
  ];
  addressesEnum = {
    '1': 'current-address',
    '2': 'domicile',
    '3': 'parent-home',
  };
  employmentTypes = {
    1: 'full-time',
    2: 'part-time',
    3: 'director-manager',
  };
  bloodGroups = {
    1: 'A',
    2: 'B',
    3: 'O',
    4: 'AB',
  };
  rhesusFactor = {
    1: '+',
    2: '-',
  };
  accountsTypes = {
    1: 'basic',
    2: 'temporary',
    3: 'saving',
    4: 'other',
  };
  constructor(private apiEndpointsService: ApiEndpointsService, private apiHttpService: ApiHttpService) {}

  getEmployeeList(pageNumber: number = 1, filterObject?: any): Observable<EpmResponse<EmployeeList[]>> {
    const url = this.apiEndpointsService.createUrlWithQueryParameters('employee/employee-profile-list', qs => {
      for (let obj in filterObject) {
        if (filterObject[obj]) qs.push(`filter[${obj}]`, filterObject[obj]);
      }
      qs.push('page', pageNumber);
    });
    return this.apiHttpService.get<EpmResponse<EmployeeList>>(url);
  }

  getEmployeeContactList(pageNumber: number = 1, filterObject?: any): Observable<EpmResponse<EmployeeList>> {
    const url = this.apiEndpointsService.createUrlWithQueryParameters('employee/contact-details-list', qs => {
      for (let obj in filterObject) {
        if (filterObject[obj]) qs.push(`filter[${obj}]`, filterObject[obj]);
      }

      qs.push('page', pageNumber);
    });
    return this.apiHttpService.get<EpmResponse<EmployeeContact>>(url);
  }

  getEmployeeInsuranceList(pageNumber = 1, filterObject?: any): Observable<EpmResponse<EmployeeInsuranceList[]>> {
    const url = this.apiEndpointsService.createUrlWithQueryParameters('employee/insurances-details-list', qs => {
      for (let obj in filterObject) {
        if (filterObject[obj]) qs.push(`filter[${obj}]`, filterObject[obj]);
      }

      qs.push('page', pageNumber);
    });
    return this.apiHttpService.get<EpmResponse<EmployeeInsuranceList>>(url);
  }
  getEmployeePersonalDetails(employee_number: number): Observable<EmployeeProfileDetails> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('employee', [employee_number, 'show']);
    return this.apiHttpService.get<EmployeeProfileDetails>(url);
  }

  exportExcelList(currentPageIndex: number) {
    let urlPathVariable: string;
    switch (currentPageIndex) {
      case 0:
        urlPathVariable = this.exportPages[currentPageIndex];
        break;
      case 1:
        urlPathVariable = this.exportPages[currentPageIndex];
        break;
      case 2:
        urlPathVariable = this.exportPages[currentPageIndex];
        break;
      default:
        urlPathVariable = this.exportPages[0];
        break;
    }
    const url = this.apiEndpointsService.createUrlWithPathVariables('employee', [urlPathVariable]);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }
}
