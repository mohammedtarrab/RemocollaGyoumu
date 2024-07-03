import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

@Injectable({
  providedIn: 'root',
})
/**
 * this service contains all company department API methods
 */
export class CompanyDepartmentService {
  private url = this.apiEndpointsService.createUrl('company-details/department');
  private dEUrl = this.apiEndpointsService.createUrl('company-details/department');
  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}
  /**
   * this method is responsible for getting all departments by backend API with pagination
   * @param page - the page number you want to get
   */
  getCompanyDepartmentList(page) {
    return this.apiHttpService.get(this.url + `?page=${page}`);
  }
  /**
   * this getter method is responsible for getting all departments by backend API without pagination
   */
  get getDepartments() {
    return this.apiHttpService.get(this.url);
  }
  /**
   * this method is responsible for adding new department by calling a backend API
   * @param data - department data that you want to add
   */
  addDepartment(data: { name: string; color: string }) {
    return this.apiHttpService.post(this.url, data);
  }
  /**
   * this method is responsible for deleting the department by calling a backend API
   * @param id - department row id
   */
  deleteDepartment(id: number) {
    return this.apiHttpService.delete(`${this.url}/${id}`);
  }
  /**
   * this method is responsible for editing the department by calling a backend API
   * @param id - department row id
   * @param data - department new data that you want to update
   */
  editDepartment(id: number, data: { name: string; color: string }) {
    return this.apiHttpService.put(`${this.url}/${id}`, data);
  }

  exportDepartmentList() {
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(`${this.url}/export`, options);
  }
}
