import { Injectable, OnDestroy, OnInit } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpResponse, HttpParams } from '@angular/common/http';
import { take, exhaustMap, map } from 'rxjs/operators';
import { catchError } from 'rxjs/operators';
import { Subscription, throwError } from 'rxjs';
import { AuthenticationService } from '../services/authentication.service';
import { LoaderService } from '../services/spinner-loading';
import { IUser } from '../interfaces/user.interface';
import { TranslateService } from '@ngx-translate/core';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { DEMO_DAY, DEMO_MONTH, DEMO_WEEK, DEMO_YEAR, IS_DEMO_MODE } from 'src/app/shared/constants/demo-date.constant';
import { ActivatedRoute } from '@angular/router';
import * as moment from 'moment';
/**
 * Angular HTTP interceptor. by useing HTTP methods statuses we handle the authentication, loading indicators, notifications, and demo mode settings.
 */
@Injectable()
export class AuthInterceptorService implements HttpInterceptor, OnInit, OnDestroy {
  impersonatedUserSub: Subscription;
  translateSub: Subscription;
  impersonatedUser: IUser;
  userManager;
  combineParams = new HttpParams();

  constructor(
    private authenticationService: AuthenticationService,
    private loaderService: LoaderService,
    private translate: TranslateService,
    private notifier: notifierService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.impersonatedUser = JSON.parse(localStorage.getItem('impersonatedUser'));
    this.userManager = JSON.parse(localStorage.getItem('userData'));
    this.userManager = this.userManager ? this.userManager : sessionStorage.getItem('userData');
  }

  /**
   * Gets the current language either from the translation service or the default language.
   * @return {string} The current language.
   */
  getCurrentLanguage(): string {
    if (this.translate.currentLang) return this.translate.currentLang;
    else return this.translate.getDefaultLang();
  }

  /**
   * Intercepts HTTP requests and adds headers, handles loading indicators, and processes responses/errors.
   * @param {HttpRequest<any>} req - The intercepted HTTP request.
   * @param {HttpHandler} next - The next HTTP handler in the chain.
   * @return {Observable<HttpEvent<any>>} The observable of the intercepted HTTP event.
   */
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    let combineParams = new HttpParams();
    if (!(req.url.includes('svg') || req.headers.has('skip'))) {
      this.loaderService.setLoading(true, req.url);
    }
    if (req.url.includes('export')) {
      if (req.url.includes('annual-report')) {
        const params = this.route.snapshot.queryParams;
        for (let key in params) {
          if (key !== 'page') {
            if (key === 'employee_id') {
              combineParams = combineParams.set(`filter[${key}]`, params[key]);
            } else {
              const fromToDateString = params[key];
              const fromToDate = JSON.parse(fromToDateString);
              const startDate = fromToDate.start;
              const endDate = fromToDate.end;
              combineParams = combineParams.set(
                `filter[${key}]`,
                `${moment(startDate).format('YYYY-MM-DD')},${moment(endDate).format('YYYY-MM-DD')}`
              );
            }
          }
        }
      } else {
        const params = this.route.snapshot.queryParams;
        for (let key in params) {
          if (key !== 'page') {
            switch (key) {
              case 'datePickerRange': {
                const fromToDate = JSON.parse(params[key]);
                const startDate = moment(fromToDate.start).format('YYYY-MM-DD');
                const endDate = moment(fromToDate.end).format('YYYY-MM-DD');
                combineParams = combineParams.set(`filter[${key}]`, `${startDate},${endDate}`);
                break;
              }
              case 'bidDate': {
                const fromToDate = JSON.parse(params[key]);
                const startDate = moment(fromToDate.start).format('YYYY-MM-DD');
                const endDate = moment(fromToDate.end).format('YYYY-MM-DD');
                combineParams = combineParams.set(`filter[${key}]`, `${startDate},${endDate}`);
                break;
              }
              case 'constructionDate': {
                const fromToDate = JSON.parse(params[key]);
                const startDate = moment(fromToDate.start).format('YYYY-MM-DD');
                const endDate = moment(fromToDate.end).format('YYYY-MM-DD');
                combineParams = combineParams.set(`filter[${key}]`, `${startDate},${endDate}`);
                break;
              }
              default: {
                combineParams = combineParams.set(`filter[${key}]`, params[key]);
                break;
              }
            }
          }
        }
      }
    }
    return this.authenticationService.user.pipe(
      take(1),
      exhaustMap(user => {
        let modifiedReq: HttpRequest<any>;
        // Handle demo mode settings if applicable.
        if (IS_DEMO_MODE && !req.url.includes('svg'))
          modifiedReq = req.clone({
            setHeaders: {
              Accept: 'application/json',
              'Access-Control-Allow-Origin': '*',
              'Accept-Language': this.getCurrentLanguage() || 'jp',
              authorization: 'Bearer ' + user?.access_token,
              timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            },
            params: req.params
              .set('from_date', `${DEMO_YEAR}-${DEMO_MONTH}-1`)
              .set('to_date', `${DEMO_YEAR + 1}-${DEMO_MONTH - 1}-1`)
              .set('year', DEMO_YEAR)
              .set('month', DEMO_MONTH)
              .set('week', DEMO_WEEK)
              .set('day', DEMO_DAY),
          });
        else
          modifiedReq = req.clone({
            setHeaders: {
              Accept: 'application/json',
              'Access-Control-Allow-Origin': '*',
              'Accept-Language': this.getCurrentLanguage() || 'jp',
              authorization: 'Bearer ' + user?.access_token,
              timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            },
            params: combineParams,
          });
        return next
          .handle(modifiedReq)
          .pipe(
            map((event: HttpResponse<any>) => {
              // Handle HttpResponse events, show notifications, and manage loading indicators.
              if (event instanceof HttpResponse) {
                if (event.status === 200 && event.body?.message) {
                  if (event?.body?.is_not_delete?.length > 0)
                    this.notifier.showNotification(event.body.message, 'warning');
                  else this.notifier.showNotification(event.body.message, 'success');
                }
                this.loaderService.setLoading(false, req.url);
              }
              return event;
            }),
            catchError(error => {
              // Handle errors, show notifications, and manage loading indicators.
              if (error.status === 422 && error.error.message && !req.headers.has('hideNotification')) {
                this.notifier.showNotification(error.error.message, 'warning');
              }

              if (error.status === 401) {
                this.notifier.showNotification(this.translate.instant('auth-pages.get-out'), 'error');
                this.authenticationService.logout();
              }

              if (error.status === 500) {
                this.notifier.showNotification(this.translate.instant('notification.internal-error'), 'error');
              } else if (!req.url.includes('svg') && !window.navigator.onLine) {
                this.notifier.showNotification(this.translate.instant('notification.network-error'), 'warning');
              }

              this.loaderService.setLoading(false, req.url);
              return throwError(() => error);
            })
          )
          .pipe(
            catchError(error => {
              this.loaderService.setLoading(false, req.url);
              return throwError(() => error);
            })
          );
      })
    );
  }
  /** Unsubscribes from the subscribtions */
  ngOnDestroy(): void {
    this.impersonatedUserSub.unsubscribe();
    this.translateSub.unsubscribe();
  }
}
