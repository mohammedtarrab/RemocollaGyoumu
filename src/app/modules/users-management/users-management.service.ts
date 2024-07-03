import { Injectable } from '@angular/core';
import { ApiEndpointsService } from '../../core/services/api-endpoints.service';
import { ApiHttpService } from '../../core/services/api-http.service';
import { catchError, delay, distinctUntilChanged, map, switchMap } from 'rxjs/operators';
import { User } from './shared/interfaces/user.interface';
import { Role } from './shared/interfaces/role.interface';
import { AsyncValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';
import { Observable, of } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class UsersManagementService {
  userUrl: string = this.apiEndpointsService.createUrl('user');
  groupUrl: string = this.apiEndpointsService.createUrl('group');

  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}

  //! ROLES
  getAllRoles(skipLoader?: boolean) {
    const url = this.apiEndpointsService.createUrl('role');
    if (skipLoader)
      return this.apiHttpService.get<{ data: Role[] }>(url, { headers: { skip: 'true' } }).pipe(
        map((el: any) => {
          return el.data.map(el => {
            return { id: el.id, name: el.name, color: el.color, selected: false, title: el.title };
          });
        })
      );
    return this.apiHttpService.get<{ data: Role[] }>(url).pipe(
      map((el: any) => {
        return el.data.map(el => {
          return { id: el.id, name: el.name, color: el.color, selected: false, title: el.title };
        });
      })
    );
  }

  //! USERS
  getAllUsers(page?: number, filterObject?: any) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters('user', qs => {
      for (let obj in filterObject) {
        if (filterObject[obj]) qs.push(`filter[${obj}]`, filterObject[obj]);
      }
      qs.push('page', page);
    });
    return this.apiHttpService.get(url);
  }

  getAllActiveUsers(pageNumber?: number, skipGroups: boolean = false) {
    const activeUserUrl = this.apiEndpointsService.createUrl('user-active');
    const userUrl = pageNumber ? activeUserUrl + `?page=${pageNumber}&limit=15&noGroups=${skipGroups}` : activeUserUrl;
    return this.apiHttpService.get(userUrl).pipe(
      map((res: any) => {
        const data: User[] = res.data;
        const meta = res?.meta;
        if (meta) {
          const paginationConfig = meta;
          return { data, paginationConfig };
        }
        return { data };
      })
    );
  }

  getUserInfo(id: number) {
    return this.apiHttpService.get(this.userUrl + '/' + id).pipe(
      map((res: any) => {
        const data: User = res.data;
        return data;
      })
    );
  }

  getUserInfoWithSelected(id: number) {
    const fullUrl = this.apiEndpointsService.createUrlWithQueryParameters(`user/${id}`, qs => {
      qs.push('selected', true);
    });
    return this.apiHttpService.get(fullUrl).pipe(
      map((res: any) => {
        const data: User = res.data;
        return data;
      })
    );
  }

  addUser(user: User) {
    const options = { headers: { hideNotification: 'true' } };
    return this.apiHttpService.post(this.userUrl, user, options);
  }

  editUser(id: number, newUserInfo: User) {
    return this.apiHttpService.put(this.userUrl + '/' + id, newUserInfo);
  }

  deleteUser(id: number) {
    return this.apiHttpService.delete(this.userUrl + '/' + id);
  }

  activateUser(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('user', [id, 'unfreeze']);
    return this.apiHttpService.put(url);
  }

  deactivateUser(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('user', [id, 'freeze']);
    return this.apiHttpService.put(url);
  }

  exportUsersList() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('user', ['export']);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  exportUsersTemplate() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('user', ['export-template']);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  importUsersTemplate(templateFile: FormData) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('user', ['import']);
    const options = { Accept: 'multipart/form-data', headers: { hideNotification: 'true' } };
    return this.apiHttpService.post(url, templateFile, options);
  }

  printUsersList() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('user', ['printUserListTemplate']);
    return this.apiHttpService.get(url);
  }

  employeeNumberValidator(userId?: number, empId?: number): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      return this.checkIfEmployeeNumberExists(control.value, userId, empId).pipe(
        map(() => {
          if (control.value.length > 20) {
            control.markAsTouched();
            return of({ maxLengthViolation: true });
          }
          return null;
        }),
        catchError(error => {
          if (error.status === 422) {
            control.markAsTouched();
            if (control.value == 0) return of({ employeeNumberNotZero: true });
            return of({ employeeNumberExists: true });
          } else return of({ somethingWentWrong: true });
        })
      );
    };
  }

  checkIfEmployeeNumberExists(employeeNumber: string, userId?: number, employee_id?: number): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('user', ['employee-number-checker']);
    const data = userId
      ? { employee_number: employeeNumber + '', user_id: userId }
      : { employee_number: employeeNumber };
    if (employee_id === undefined)
      return this.apiHttpService.post(url, data, { headers: { skip: 'true', hideNotification: 'true' } });
    const empData = { employee_number: employeeNumber, employee_id: employee_id };
    return this.apiHttpService.post(url, empData, { headers: { skip: 'true' } });
  }

  //! GROUPS
  getAllGroups(page?: number, filterObject?: any, skipLoader?: boolean) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters('group', qs => {
      if (!skipLoader) {
        qs.push('with_roles', true);
        for (let obj in filterObject) {
          if (filterObject[obj]) qs.push(`filter[${obj}]`, filterObject[obj]);
        }
        if (page) qs.push('page', page);
      }
    });
    if (skipLoader) return this.apiHttpService.get(url, { headers: { skip: 'true' } });
    return this.apiHttpService.get(url);
  }

  getGroupInfo(id: number, allData: boolean = false): any {
    const url = this.apiEndpointsService.createUrlWithQueryParameters('group/' + id, qs => {
      if (!allData) qs.push('forEdit', true);
    });
    return this.apiHttpService.get(url).pipe(
      map((res: any) => {
        const data = res.data;
        if (allData) return data;
        return {
          name: data.name,
          description: data.description,
          color: data.color,
          role_id: data.roles,
          user_id: data.users,
        };
      })
    );
  }

  addGroup(data: any) {
    return this.apiHttpService.post(this.groupUrl, data);
  }

  editGroup(id: number, data: any) {
    return this.apiHttpService.put(this.groupUrl + '/' + id, data);
  }

  deleteGroup(id: number) {
    return this.apiHttpService.delete(this.groupUrl + '/' + id);
  }

  activateGroup(id: number) {
    return this.apiHttpService.put(`${this.groupUrl}/${id}/unfreeze`);
  }

  deactivateGroup(id: number) {
    return this.apiHttpService.put(`${this.groupUrl}/${id}/freeze`);
  }

  exportGroupsList() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('group', ['export']);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  printGroupsList() {
    // Not implemented yet
    const url = this.apiEndpointsService.createUrlWithPathVariables('group', ['printUserListTemplate']);
    return this.apiHttpService.get(url);
  }

  /**
   * This service used as an async validator in User Form.
   * @param empId represent the Employee Id.
   * @returns control value for every time the field changes.
   */
  emailValidatorService(empId?: number): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> => {
      const email = control.value;
      let url;
      if (empId) {
        url = this.apiEndpointsService.createUrlWithPathVariables('check-email', [empId]);
      } else {
        url = this.apiEndpointsService.createUrlWithPathVariables('check-email');
      }
      return of(control.value).pipe(
        delay(2000),
        distinctUntilChanged(),
        switchMap(() => {
          return this.apiHttpService.post(url, { email }, { headers: { skip: 'true' } }).pipe(
            map(response => {
              return null;
            }),
            catchError(error => {
              if (error.status === 422) {
                control.markAsTouched();
                if (control.value == 0) return of({ employeeNumberNotZero: true });
                return of({ emailExists: true });
              } else return of({ somethingWentWrong: true });
            })
          );
        })
      );
    };
  }
}
