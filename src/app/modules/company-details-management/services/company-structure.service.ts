import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
/**
 * this service contains all company structure API methods
 */
export class CompanyStructureService {
  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}
  private gaUrl = this.apiEndpointsService.createUrl('company-details/job-title');
  private deUrl = this.apiEndpointsService.createUrl('company-details/job-title');
  /**
   * this method is responsible getting all the job titles by calling backend API
   */
  getJobTitle() {
    return this.apiHttpService.get(this.gaUrl).pipe(
      map(el => {
        const { data } = el;
        const d = data.map(el => {
          return {
            id: el.id.toString(),
            label: el.name,
            parentId: el.job_title_id ? el.job_title_id.toString() : el.id.toString(),
            department: el.department,
            is_used: el.is_used,
          };
        });
        return d;
      })
    );
  }
  /**
   * this method is responsible for adding new job title node by calling backend API
   * @param data - contains all job title node data
   */
  addJobTitle(data: { name: string; job_title_id: number; department_id: number }) {
    return this.apiHttpService.post(this.gaUrl, data);
  }
  /**
   * this method is responsible for deleting job title node by calling backend API
   * @param id - job title id you want to delete
   */
  deleteJobTitle(id: number) {
    return this.apiHttpService.delete(this.deUrl + '/' + id).pipe(
      map(el => {
        const { data } = el;

        const d = data.map(el => {
          return {
            id: el.id.toString(),
            label: el.name,
            parentId: el.job_title_id ? el.job_title_id.toString() : el.id.toString(),
            department: el.department,
            is_used: el.is_used,
          };
        });
        return d;
      })
    );
  }
  /**
   * this method is responsible for updating the job title node by calling backend API
   * @param id - job title node id that you want to update
   * @param name - the new name for job title node
   * @param job_title_id - the job title parent's id
   * @param department_id - department id that belongs to the job title node
   */
  editJobTitle(id: number, name: string, job_title_id: number, department_id: number) {
    if (job_title_id == id) {
      job_title_id = null;
    }
    return this.apiHttpService.put(this.deUrl + '/' + id, { name, job_title_id, department_id });
  }
  /**
   * this method is responsible for getting all the departments by calling backend API
   */
  get getDepartments() {
    const url = this.apiEndpointsService.createUrl('company-details/department');
    return this.apiHttpService.get(url);
  }
}
