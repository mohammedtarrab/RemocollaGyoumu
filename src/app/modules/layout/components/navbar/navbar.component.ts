import { Component, EventEmitter, ElementRef, OnDestroy, OnInit, Output, Input, ViewChild } from '@angular/core';
import { BreadcrumbsService } from '../../../../core/services/breadcrumbs.service';
import { Observable, Subscription } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ChangePasswordDialogComponent } from 'src/app/shared/components/change-password-dialog/change-password-dialog.component';
import { NoopScrollStrategy } from '@angular/cdk/overlay';
import { AttendanceManagementService } from 'src/app/modules/attendance-management/services/attendance-management.service';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { WorkInstructionsService } from 'src/app/modules/employee-work-management/work-instructions/work-instructions.service';
import { permissions } from 'src/app/core/constants/permissions';
import { DayReportsService } from 'src/app/modules/employee-work-management/services/day-reports.service';
/**
 * Angular component representing the navigation bar of the application.
 */
@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnInit, OnDestroy {
  @Output() toggleLanguage = new EventEmitter();
  @Input('drawer') drawer;
  @ViewChild('editArrival') editArrival;

  private LanguageSub: Subscription;
  private impersonatedUserSub: Subscription;
  private attendanceTimeSub: Subscription;
  accessTranslation = availableRoutes.layout;
  m4Privalage = false;
  breadcrumbs$: Observable<any[]>;
  impersonatedUser: any;
  /**
   * Flag indicating whether the component is in 'show' state.
   * @type {boolean}
   */
  show: boolean = false;
  rememberMe = localStorage.getItem('rememberMe');
  /**
   * Flag indicating whether the user has changed the password for hiding
   * the "Change password popup in navbar" this appears when you are have you first login.
   * @type {boolean}
   */
  hasChanged = true;
  attendanceTime;
  message = '';
  timeStep;
  timeTranslationAccess: string = availableRoutes.employeeTimeManagement + '.' + availableRoutes.fillInDayReport;
  timeFormGroup: UntypedFormGroup;
  overtimeSettings;
  workInstruction: {
    starts_at: number;
    ends_at: number;
  };
  reportId: number;

  constructor(
    private readonly breadcrumbService: BreadcrumbsService,
    private translateService: TranslateService,
    private router: Router,
    private dialog: MatDialog,
    public auth: AuthenticationService,
    private attendanceService: AttendanceManagementService,
    fb: UntypedFormBuilder,
    private notifier: notifierService,
    private workInstructionsService: WorkInstructionsService,
    public dayReportsService: DayReportsService
  ) {
    this.timeFormGroup = fb.group(
      {
        edit_arrival: [null],
        edit_departure: [null],
      },
      {
        validator: NumberValidator.NumberRange('edit_arrival', 'edit_departure'),
      } as any
    );
  }

  ngOnInit(): void {
    this.getUserDetails();
    this.impersonatedUserSub = this.auth.user.subscribe(value => {
      const _permissions = value?._permissions ? value?._permissions : value?.permissions;
      if (value) this.m4Privalage = _permissions?.some(permission => permission == permissions.m4_module);
      this.getUserDetails();
      if (value) this.getTodayReport();
      this.hasChanged = value?.hasChangedPassword;
    });

    this.breadcrumbs$ = this.breadcrumbService.breadcrumbs$;
    this.LanguageSub = this.translateService.onLangChange.subscribe(event => {
      this.breadcrumbs$ = this.breadcrumbService.breadcrumbs$;
    });
    this.attendanceTimeSub = this.auth.attendanceTime.subscribe(value => {
      if (value) {
        this.attendanceTime = value;

        this.timeFormGroup.patchValue(value);
      }
    });
    this.workInstructionsService.workInstructionUpdater$.subscribe(newValue => {
      this.workInstruction = newValue;
    });
  }

  /**
   * Gets the form control for a specific time input (edit_arrival, edit_departure).
   * @param {string} name - The name of the time input.
   * @returns {UntypedFormControl} - The form control for the specified time input.
   */
  geTimeDateControl(name: string) {
    return this.timeFormGroup.get(name) as UntypedFormControl;
  }

  /**
   * Retrieves today's report for Employee Work Management (M4) and updates the attendance time and work instruction.
   * @returns {Subscription} - The subscription for the API call.
   */
  getTodayReport() {
    return this.attendanceService.getTodayReport().subscribe({
      next: res => {
        this.auth.attendanceTime.next(res.data.day_report);
        this.attendanceTime = res.data.day_report;
        this.workInstruction = this.attendanceTime?.workInstruction;
        this.timeStep = res.data?.overTimeSetting?.over_time_setting?.attendance_step;
        this.timeFormGroup.patchValue(res.data.day_report);
      },
      error: err => {
        if (err.status == 422) {
          this.message = err.error.message;
        }
        this.workInstruction = null;
        this.attendanceTime = null;
      },
    });
  }

  /**
   * Retrieves user details.
   */
  getUserDetails() {
    if (this.rememberMe) this.impersonatedUser = JSON.parse(localStorage.getItem('impersonatedUser'));
    else this.impersonatedUser = JSON.parse(sessionStorage.getItem('impersonatedUser'));
    this.show = !!this.impersonatedUser;
  }

  /**
   * Lifecycle hook called before Angular destroys the component.
   */
  ngOnDestroy() {
    this.LanguageSub?.unsubscribe();
    this.impersonatedUserSub?.unsubscribe();
    this.attendanceTimeSub?.unsubscribe();
  }

  /**
   * Deactivates impersonation mode and navigates to a M1.
   */
  deactivateMode() {
    if (this.rememberMe) localStorage.removeItem('impersonatedUser');
    else sessionStorage.removeItem('impersonatedUser');

    this.auth.autoLogin();
    this.show = false;
    this.dialog.closeAll();
    this.router.navigate([`/${availableRoutes.layout}/${availableRoutes.usersManagement}`]);
  }

  /**
   * Changes the language.
   */
  changeLang() {
    let lang = this.translateService.currentLang;
    lang === 'jp' ? (lang = 'en') : (lang = 'jp');
    this.translateService.use(lang);
    localStorage.setItem('lang', lang);
  }

  /**
   * Prevents the click event from propagating.
   * @param {Event} e - The click event.
   */
  preventClick(e) {
    e.stopPropagation();
  }

  /**
   * Updates the user's password.
   */
  updateUserPassword() {
    this.dialog
      .open(ChangePasswordDialogComponent, {
        width: '400px',
        height: '300px',
        scrollStrategy: new NoopScrollStrategy(),
      })
      .afterClosed()
      .subscribe(result => {
        if (result === 'changed') {
          this.auth.updatePasswordFlag();
        }
      });
  }

  /**
   * Sets the arrival time in today Day report for employee.
   */
  setArrivalTime() {
    if (
      typeof this.attendanceTime?.actual_arrival === 'number' ||
      typeof this.attendanceTime?.edit_arrival === 'number'
    )
      return;
    this.attendanceService.setActualArrivalTime().subscribe(res => {
      this.auth.attendanceTime.next(res.data.day_report);
      this.attendanceTime = res.data.day_report;
      this.overtimeSettings = res.data?.overtimeSettings?.over_time_setting;
      this.workInstruction = res.data?.workInstruction;
      this.timeStep = res.data?.overTimeSetting?.over_time_setting?.attendance_step;
      this.auth.flag.next(true);
    });
  }

  /**
   * Opens a dialog for editing arrival and departure times.
   */
  openWorkDialog() {
    if (
      typeof this.attendanceTime?.actual_arrival !== 'number' &&
      typeof this.attendanceTime?.edit_arrival !== 'number'
    ) {
      this.notifier.showNotification(this.translateService.instant('notification.set-actual-first'));
      return;
    }
    let arrivalTime = this.geTimeDateControl('edit_arrival')?.value;
    let departureTime = this.geTimeDateControl('edit_departure')?.value;
    if (
      typeof this.geTimeDateControl('edit_arrival')?.value !== 'number' &&
      typeof this.attendanceTime?.actual_arrival === 'number'
    )
      arrivalTime = this.customCeilTime(this.timeStep, this.attendanceTime?.actual_arrival);

    if (
      typeof this.geTimeDateControl('edit_departure')?.value !== 'number' &&
      typeof this.attendanceTime?.actual_departure === 'number'
    )
      departureTime = this.customCeilTime(this.timeStep, this.attendanceTime?.actual_departure);

    if (arrivalTime) this.geTimeDateControl('edit_arrival').setValue(arrivalTime);

    if (departureTime) this.geTimeDateControl('edit_departure').setValue(departureTime);
    this.dialog.open(this.editArrival, {
      width: '312px',
      height: '30vh',
      position: {
        top: '60px',
        right: '10%',
      },
      backdropClass: 'notification-backdrop',
      scrollStrategy: new NoopScrollStrategy(),
    });
  }

  /**
   * Updates the arrival time based on the provided input values.
   * @returns {void}
   */
  updateArrivalTime(): void {
    if (
      typeof this.attendanceTime?.actual_arrival !== 'number' &&
      typeof this.attendanceTime?.edit_arrival !== 'number'
    )
      return;
    this.attendanceService.editArrivalTime(this.geTimeDateControl('edit_arrival').value).subscribe(res => {
      this.attendanceTime = res.day_report;
      this.auth.attendanceTime.next(res.day_report);
    });
  }

  /**
   * Updates the departure time based on the provided input values.
   * @returns {void}
   */
  updateDepartureTime(): void {
    if (
      typeof this.attendanceTime?.actual_departure !== 'number' &&
      typeof this.attendanceTime?.edit_departure !== 'number' ||
      this.geTimeDateControl('edit_departure').invalid
    )
      return;
    this.attendanceService.editDepartureTime(this.geTimeDateControl('edit_departure').value).subscribe(res => {
      this.attendanceTime = res.day_report;
      this.auth.attendanceTime.next(res.day_report);
    });
  }

  /**
   * Sets the departure for the today day report based on the current work instructions and attendance time.
   * @returns {void}
   */

  setDepartureTime(): void {
    if (
      !this.workInstruction ||
      (typeof this.attendanceTime?.actual_arrival !== 'number' &&
        typeof this.attendanceTime?.edit_arrival !== 'number') ||
      ((typeof this.attendanceTime?.actual_arrival == 'number' ||
        typeof this.attendanceTime?.edit_arrival === 'number') &&
        (typeof this.attendanceTime?.actual_departure === 'number' ||
          typeof this.attendanceTime?.edit_departure === 'number'))
    )
      return;
    if (this.attendanceService.reportId) {
      this.attendanceService.getTodayReport().subscribe({
        next: res => {
          if (
            res.data.day_report.id === this.attendanceService.reportId &&
            this.router.url.toString().includes(availableRoutes.fillInDayReport)
          ) {
            this.attendanceService.departure$.next(res.data.day_report);
          } else {
            this.attendanceService.setActualDepartureTime().subscribe({
              next: res => {
                this.auth.attendanceTime.next(res.data.day_report);
                this.attendanceTime = res.data.day_report;
              },
              error: () => {
                this.getTodayReport();
              },
            });
          }
        },
      });
    } else {
      this.attendanceService.setActualDepartureTime().subscribe({
        next: res => {
          this.auth.attendanceTime.next(res.data.day_report);
          this.attendanceTime = res.data.day_report;
        },
        error: () => {
          this.getTodayReport();
        },
      });
    }
  }
  /**
   * Responsible for apply ceil on times.
   * @param slotTime the time slot determined by overtime setting page in (Time Settings card).
   * @param time the time like (actual_arrival, actual_departure) you want to apply ceil on it.
   * @returns the time value that we will apply ceil on it.
   */
  customCeilTime(slotTime: number, time: number): number {
    const timeArr = time.toString().split('.');
    const minutes = time % 1;
    let floatTime = +timeArr[0] * 1.0;
    const closest = (Math.ceil(minutes / slotTime) * slotTime) % 60;
    floatTime += closest;
    if (minutes !== 0 && closest === 0) floatTime++;
    return floatTime;
  }
}
