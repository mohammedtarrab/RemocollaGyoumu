import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { User } from '../classes/user.class';
import { ApiHttpService } from './api-http.service';
import { ApiEndpointsService } from './api-endpoints.service';
import { MatDialog } from '@angular/material/dialog';
import { IRoute } from '../interfaces/routes.interface';
import { availableRoutes, routes } from '../constants/routes';
import { IUser } from '../interfaces/user.interface';
import { permissionsValues } from '../constants/permissions';
import { DayReport } from 'src/app/modules/employee-work-management/interfaces/day-report/day-report.interface';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { TranslateService } from '@ngx-translate/core';
import { FillInReportService } from 'src/app/modules/employee-work-management/services/fil-in-report.service';
/**
 * Angular service for handling user authentication, authorization, and related operations.
 */
@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  /**
   * BehaviorSubject representing the current authenticated user.
   */
  user = new BehaviorSubject<User | null>(null);
  private updateEvent = new Subject<void>();
  modeFillInDay: boolean;
  updateEvent$ = this.updateEvent.asObservable();
  finish = new BehaviorSubject<boolean>(false);
  logoutIn: boolean;
  need: boolean;
  triggerUpdate() {
    this.updateEvent.next();
  }
  id: any;
  /**
   * BehaviorSubject representing the attendance time for the current user.
   */
  attendanceTime = new BehaviorSubject<DayReport>(null);
  flag = new BehaviorSubject<boolean>(false);
  /**
   * Array of all application routes.
   */
  allRoutes: IRoute[];
  translationAccess: string = availableRoutes.employeeTimeManagement + '.' + availableRoutes.fillInDayReport;

  /**
   * Flag indicating whether the user has changed their password after his first login.
   */
  hasChangedPassword!: boolean;
  rememberMe = localStorage.getItem('rememberMe');

  constructor(
    private router: Router,
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService,
    private dialog: MatDialog,
    private notifier: notifierService,
    private translateService: TranslateService,
    private fillInReportService: FillInReportService,
    private translate: TranslateService
  ) {
    this.allRoutes = routes;
  }

  /**
   * Handles user authentication and sets the authenticated user/impersonated user.
   * @param {IUser} user - The user data received from authentication.
   * @param {any} impersonatedUser - The impersonated user data.
   * @return {void}
   */
  public handleAuthentication(user: IUser, impersonatedUser: any): void {
    if (this.rememberMe) {
      if (localStorage.getItem('impersonatedUser') && impersonatedUser) {
        localStorage.setItem('impersonatedUser', JSON.stringify(impersonatedUser));
        const newUser = new User(impersonatedUser);
        this.user.next(newUser);
        return;
      }
    } else {
      if (sessionStorage.getItem('impersonatedUser') && impersonatedUser) {
        sessionStorage.setItem('impersonatedUser', JSON.stringify(impersonatedUser));
        const newUser = new User(impersonatedUser);
        this.user.next(newUser);
        return;
      }
    }
    if (!user) {
      this.user.next(null);
      return;
    }

    const newUser = new User(user);
    this.user.next(newUser);

    if (this.rememberMe) {
      localStorage.setItem('userData', JSON.stringify(user));
    } else {
      sessionStorage.setItem('userData', JSON.stringify(user));
    }
  }

  /** Used when we change the details of the user we logging in so we need to immediate upload of the profile details includes the profile image */
  updateImage(image: string) {
    if (this.rememberMe) {
      const currentUser = localStorage.getItem('userData') ? 'userData' : 'impersonatedUser';
      const user = JSON.parse(localStorage.getItem(currentUser)) as any;
      user.image = image;
      localStorage.setItem(currentUser, JSON.stringify(user));
    } else {
      const currentUser = sessionStorage.getItem('userData') ? 'userData' : 'impersonatedUser';
      const user = JSON.parse(sessionStorage.getItem(currentUser)) as any;
      user.image = image;
      sessionStorage.setItem(currentUser, JSON.stringify(user));
    }
    this.user.getValue().image = image;
    this.user.next(this.user.getValue());
  }

  /**
   * Gets the concatenated full name of the user (kanji representation).
   * @return {string} The concatenated full name of the user.
   */
  getName(): string {
    return this.user.getValue()?.nameKanji + '' + this.user.getValue()?.nameFamilyKanji;
  }

  /**
   * Gets an object with kanji representation of the user's name.
   * @return {{ nameKanji: string, nameFamilyKanji: string }} Object with kanji representation of the user's name.
   */
  getObjectName(): { nameKanji: string; nameFamilyKanji: string } {
    return { nameKanji: this.user.getValue()?.nameKanji, nameFamilyKanji: this.user.getValue()?.nameFamilyKanji };
  }

  /**
   * Automatically logs in the user based on stored session or local storage data.
   * @return {void}
   */
  autoLogin(): void {
    let userData;
    let impersonatedUserData;
    this.rememberMe = localStorage.getItem('rememberMe');
    if (this.rememberMe) userData = JSON.parse(localStorage.getItem('userData')!);
    else userData = JSON.parse(sessionStorage.getItem('userData')!);
    if (this.rememberMe) {
      if (localStorage.getItem('impersonatedUser'))
        impersonatedUserData = JSON.parse(localStorage.getItem('impersonatedUser')!);
    } else {
      if (sessionStorage.getItem('impersonatedUser'))
        impersonatedUserData = JSON.parse(sessionStorage.getItem('impersonatedUser')!);
    }
    this.handleAuthentication(userData, impersonatedUserData);
    this.hasChangedPassword = this.user.getValue()?.hasChangedPassword;
  }

  /**
   * Determines the `Direct Module Routing URL` based on user permissions for redirection after login.
   * @param {string[]} permissions - Array of user permissions.
   * @return {string} Direct URL based on user permissions.
   */
  determineDirect(permissions: string[]): string {
    let redirect = '';
    for (let i = 0; i < this.allRoutes.length; i++) {
      if (permissions?.indexOf(this.allRoutes[i].needed_permission) !== -1) {
        redirect = this.allRoutes[i].url;
        break;
      }
    }
    return redirect;
  }

  /**
   * Logs in the user, handles authentication, and navigates to the appropriate page.
   * @param {boolean} rememberMe - Flag indicating whether to remember the user login.
   * @param {{ email: string, password: string }} userFormValue - User login credentials.
   * @return {void}
   */
  login(rememberMe: boolean, userFormValue: { email: string; password: string }): void {
    localStorage.setItem('rememberMe', rememberMe ? 'rememberMe' : '');
    const url = this.apiEndpointsService.createUrl('login');
    this.apiHttpService.post(url, userFormValue).subscribe({
      next: res => {
        const newAddedUser = new User(res);
        const url = this.determineDirect(newAddedUser.permissions);
        if (url) {
          this.rememberMe = localStorage.getItem('rememberMe');
          this.handleAuthentication(res, null);
          this.router.navigate(['/layout/users-management']);
        }
        this.hasChangedPassword = this.user.getValue().hasChangedPassword;
      },
    });
  }

  /**
   * Logs out the user, clears storage, and navigates to the login page.
   * @return {void}
   */
  logout(): void {
    this.logoutIn = true;
    if (this.modeFillInDay && !this.need) {
      let confirmLeave = confirm(this.translate.instant(`${this.translationAccess}.confirm-leave-msg`));
      if (confirmLeave) {
        this.fillInReportService.deleteReport(this.id).subscribe({
          complete: () => {
            const keepLang = localStorage.getItem('lang');
            this.user.next(null);
            localStorage.clear();
            sessionStorage.clear();
            localStorage.setItem('lang', keepLang);
            this.dialog.closeAll();
            this.router.navigate(['/login']);
          },
        });
      } else {
        this.logoutIn = false;
        return;
      }
    } else {
      const keepLang = localStorage.getItem('lang');
      this.user.next(null);
      localStorage.clear();
      sessionStorage.clear();
      localStorage.setItem('lang', keepLang);
      this.dialog.closeAll();
      this.router.navigate(['/login']);
    }
  }

  /**
   * Impersonates a user with the specified ID, handles the impersonation process, and navigates to the appropriate page.
   * @param {number} id - ID of the user to impersonate.
   * @return {void}
   */
  impersonateUser(id: number): void {
    const url = this.apiEndpointsService.createUrlWithPathVariables('user', [id, 'impersonate']);
    this.apiHttpService.put(url).subscribe((impersonatedUser: any) => {
      let url = this.determineDirect(impersonatedUser.data.permissions);
      if (!url) {
        this.notifier.showNotification(this.translateService.instant('notification.no-active'));
      } else {
        const userImpersonated = new User(impersonatedUser.data);
        if (this.rememberMe) localStorage.setItem('impersonatedUser', JSON.stringify(impersonatedUser.data));
        else sessionStorage.setItem('impersonatedUser', JSON.stringify(impersonatedUser.data));
        this.user.next(userImpersonated);
        this.dialog.closeAll();
        this.router.navigate(['/login']);
      }
    });
  }

  /**
   * Closes the impersonation session by removing impersonated user data from storage.
   * @return {void}
   */
  closeImpersonate(): void {
    localStorage.removeItem('impersonatedUser');
    sessionStorage.removeItem('impersonatedUser');
  }

  /**
   * Sends a verification email to the specified email address for password recovery.
   * @param {string} email - Email address for password recovery.
   * @return {Observable<any>} Observable representing the HTTP request.
   */
  verificationByEmail(email: string): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('password', ['email']);
    const options = { headers: { hideNotification: 'true' } };

    return this.apiHttpService.post(url, { email }, options);
  }

  /**
   * Resets the user's password using the provided reset form data.
   * @param {{ email: string, password: string, password_confirmation: string, token: string }} resetForm - Reset form data.
   * @return {Observable<any>} Observable representing the HTTP request.
   */
  resetPassword(resetForm: {
    email: string;
    password: string;
    password_confirmation: string;
    token: string;
  }): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('password', ['reset']);
    return this.apiHttpService.post(url, resetForm);
  }

  /**
   * Changes the user's password using the provided reset form data.
   * @param {{ password: string, password_confirmation: string }} resetForm - Reset form data.
   * @param {number} [userId] - ID of the user (optional).
   * @return {Observable<any>} Observable representing the HTTP request.
   */
  changePassword(resetForm: { password: string; password_confirmation: string }, userId?: number): Observable<any> {
    let url: string;
    if (userId) url = this.apiEndpointsService.createUrlWithPathVariables('password', ['change', userId]);
    else url = this.apiEndpointsService.createUrlWithPathVariables('password', ['change']);
    return this.apiHttpService.post(url, resetForm);
  }

  /**
   * Checks if the user has the specified permission.
   * @param {permissionsValues} needed_permission - Required permission.
   * @return {boolean} True if the user has the specified permission, false otherwise.
   */
  checkPermission(needed_permission: permissionsValues): boolean {
    if (this.user.getValue()?.permissions?.includes(needed_permission)) {
      return true;
    }
    return false;
  }

  /**
   * Checks if the user has at least one of the specified permissions.
   * @param {permissionsValues[]} needed_permissions - Array of required permissions.
   * @return {boolean} True if the user has at least one of the specified permissions, false otherwise.
   */
  atLeastPermission(needed_permissions: permissionsValues[]): boolean {
    /**
     * Iterates through the array of needed permissions and checks if the user has at least one of them.
     * @param {string} permission - A needed permission to check.
     * @return {boolean} True if the user has the permission, false otherwise.
     */
    const hasPermission = (permission: string): boolean => {
      return this.user.getValue().permissions?.includes(permission) ?? false;
    };

    // Determine if the user has at least one of the needed permissions
    return needed_permissions.some(hasPermission);
  }

  /**
   * Updates the password change flag for the user and stores the updated user data.
   * @return {void}
   */
  updatePasswordFlag(): void {
    const data = this.user.getValue();
    data['hasChangedPassword'] = true;
    this.user.next(data);

    if (localStorage.getItem('impersonatedUser')) {
      const user = JSON.parse(localStorage.getItem('impersonatedUser'));
      user['hasChangedPassword'] = true;
      localStorage.setItem('impersonatedUser', JSON.stringify(user));
    } else if (sessionStorage.getItem('impersonatedUser')) {
      const user = JSON.parse(sessionStorage.getItem('impersonatedUser'));
      user['hasChangedPassword'] = true;
      sessionStorage.setItem('impersonatedUser', JSON.stringify(user));
    } else if (localStorage.getItem('userData')) {
      const user = JSON.parse(localStorage.getItem('userData'));
      user['hasChangedPassword'] = true;
      localStorage.setItem('userData', JSON.stringify(user));
    } else {
      const user = JSON.parse(sessionStorage.getItem('userData'));
      user['hasChangedPassword'] = true;
      sessionStorage.setItem('userData', JSON.stringify(user));
    }
  }
}
