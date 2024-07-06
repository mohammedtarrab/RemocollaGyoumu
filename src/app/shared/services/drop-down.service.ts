import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { Observable } from 'rxjs';
import { Department } from '../components/department/department.interface';
import { Response } from '../interfaces/response.interface';
import { JobTitle } from '../components/job-title/job-title.interface';
/** Here we set all the related-to-dropdown endpoints. */
@Injectable({
  providedIn: 'root',
})
export class DropDownService {
  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}
  getDepartments(): Observable<Response<Department[]>> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('company-details', ['department']);
    return this.apiHttpService.get<Response<Department[]>>(url, { headers: { skip: 'true' } });
  }
  getJobTitles(): Observable<Response<JobTitle[]>> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('company-details', ['job-title']);
    return this.apiHttpService.get<Response<JobTitle[]>>(url, { headers: { skip: 'true' } });
  }
}
