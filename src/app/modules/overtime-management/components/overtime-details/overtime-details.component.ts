import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Observable, Subscription } from 'rxjs';
import { availableRoutes } from 'src/app/core/constants/routes';
import { MonthDialogComponent } from 'src/app/modules/employee-work-management/summary-month-report/summary-month-report.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { OvertimeConfirmData } from '../../interfaces/overtime-confirm.interface';
import { ViewOvertimeService } from '../../services/view-overtime.service';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';

@Component({
  selector: 'm11-view-overtime',
  templateUrl: './overtime-details.component.html',
  styleUrls: ['./overtime-details.component.scss'],
})
/**
 * this component initializes the main form group and provides shared methods and properties for child components.
 */
export class OvertimeDetailsComponent implements OnInit {
  accessTranslation = availableRoutes.overtimeManagement + '.' + availableRoutes.overtimeList;
  // to know that if the overtime is confirmed or not
  isConfirmed: number;
  data: OvertimeConfirmData;
  id: number;
  overtimeFormGroup: UntypedFormGroup;
  routerSubscription: Subscription;
  navigationEnd: Observable<NavigationEnd>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: UntypedFormBuilder,
    private location: Location,
    private dialogService: DialogService,
    private viewOvertimeService: ViewOvertimeService,
    public translate: TranslateService
  ) {
    this.initFormGroup();
  }

  private initFormGroup(): void {
    this.overtimeFormGroup = this.fb.group({
      attendanceAllowanceDeduction: [
        null,
        [Validators.required, NumberValidator.onlyNumbers, WhiteSpaceValidator.noWhiteSpace, Validators.min(0)],
      ],
      lateWarningDeduction: [
        null,
        [Validators.required, NumberValidator.onlyNumbers, WhiteSpaceValidator.noWhiteSpace, Validators.min(0)],
      ],
      leaveWarningDeduction: [
        null,
        [Validators.required, NumberValidator.onlyNumbers, WhiteSpaceValidator.noWhiteSpace, Validators.min(0)],
      ],
    });
  }

  ngOnInit(): void {
    // getting the id of the page
    this.id = +this.route.snapshot.paramMap.get('id');
    // getting data from the backend and assign it to data property
    this.viewOvertimeService.getOvertimeData(this.id).subscribe({
      next: res => {
        this.isConfirmed = res.data.isConfirm;
        this.data = {
          endDate: res.data.endDate,
          date: res.data?.date,
          employeeName: res.data?.employee?.nameFamilyKanji + ' ' + res.data?.employee?.nameKanji,
          department: res.data?.department?.name,
          monthReportId: res.data?.monthReportId,
          jobTitle: res.data?.jobTitle?.name,
          baseHourlyWage: res.data?.report?.actualOvertime?.baseHourlyWage,
          specialOvertime: res.data?.report?.actualOvertime?.specialOvertime,
          totalOvertimeHours: res.data?.report?.actualOvertime?.totalOvertimeHours,
          specialOvertimeAllowance: res.data?.report?.actualOvertime?.specialOvertimeAllowance,
          extraOvertimeAllowance: res.data?.report?.actualOvertime?.extraOvertimeAllowance,
          dynamic: res.data?.report?.actualOvertime?.workTimeTypes,
          hoursTotal: res.data?.report?.actualOvertime?.totals,
          numberOfDays: res.data?.report?.absence?.absenceDays,
          attendanceAllowanceDeduction: res.data?.report?.absence?.attendanceAllowanceDeduction,
          totalAbsenceDeduction: res.data?.report?.absence?.totalAbsenceDeduction,
          numberOfTimes: res.data?.report?.lateEarlyLeave?.lateEarlyTimes,
          // warningDeduction: res.data?.report?.lateEarlyLeave?.warningDeduction,
          period: res.data?.report?.lateEarlyLeave?.period,
          notWorkingDeduction: res.data?.report?.absence?.notWorkingDeduction,
          notWorkingTimeDeduction: res.data?.report?.lateEarlyLeave?.notWorkingDeduction,
          lateEarlyLeaveTotalDeduction: res.data?.report?.lateEarlyLeave?.lateEarlyTotalDeduction,
          totalDeduction: res.data?.report?.totalDeductions,
          lateCome: {
            ...res.data?.report?.lateCome,
          },
          earlyLeave: {
            ...res.data?.report?.earlyLeave,
          },
        };
        this.overtimeFormGroup.patchValue({
          attendanceAllowanceDeduction: res.data?.report?.absence?.attendanceAllowanceDeduction,
          lateWarningDeduction: res.data?.report?.lateCome?.warningDeduction,
          leaveWarningDeduction: res.data?.report?.earlyLeave?.warningDeduction,
        });
      },
      error: error => {
        // the following code redirects the user to the list if an error occurs
        this.router.navigate(['layout/' + availableRoutes.overtimeManagement]);
      },
    });
  }

  back(): void {
    this.location.back();
  }

  cancel(): void {
    this.location.back();
  }

  /**
   * this method is responsible for opening month report dialog to view its details
   */
  viewMonthReport() {
    this.dialogService.openDialog(MonthDialogComponent, {
      width: '90vw',
      height: '90vh',
      panelClass: 'custom-dialog-container',
      backdropClass: 'backdropBackground',
      data: { id: this.data.monthReportId },
    });
  }

  /**
   * this method is responsible for updating overtime data by passing overtime's id and the new data to the API method and after succeeding in the process the user redirects to the view page
   */
  save() {
    this.viewOvertimeService.updateOvertimeData(this.id, this.overtimeFormGroup.value).subscribe(res => {
      this.data = {
        date: res.data?.date,
        endDate: res.data?.endDate,
        employeeName: res.data?.employee?.nameFamilyKanji + ' ' + res.data?.employee?.nameKanji,
        department: res.data?.department?.name,
        jobTitle: res.data?.jobTitle?.name,
        baseHourlyWage: res.data?.report?.actualOvertime?.baseHourlyWage,
        specialOvertime: res.data?.report?.actualOvertime?.specialOvertime,
        totalOvertimeHours: res.data?.report?.actualOvertime?.totalOvertimeHours,
        specialOvertimeAllowance: res.data?.report?.actualOvertime?.specialOvertimeAllowance,
        extraOvertimeAllowance: res.data?.report?.actualOvertime?.extraOvertimeAllowance,
        dynamic: res.data?.report?.actualOvertime?.workTimeTypes,
        numberOfDays: res.data?.report?.absence?.absenceDays,
        attendanceAllowanceDeduction: res.data?.report?.absence?.attendanceAllowanceDeduction,
        totalAbsenceDeduction: res.data?.report?.absence?.totalAbsenceDeduction,
        numberOfTimes: res.data?.report?.lateEarlyLeave?.lateEarlyTimes,
        // warningDeduction: res.data?.report?.lateEarlyLeave?.warningDeduction,
        period: res.data?.report?.lateEarlyLeave?.period,
        notWorkingDeduction: res.data?.report?.absence?.notWorkingDeduction,
        notWorkingTimeDeduction: res.data?.report?.lateEarlyLeave?.notWorkingDeduction,
        lateEarlyLeaveTotalDeduction: res.data?.report?.lateEarlyLeave?.lateEarlyTotalDeduction,
        totalDeduction: res.data?.report?.totalDeductions,
        monthReportId: res.data?.monthReportId,
        hoursTotal: {
          ...res.data?.report?.actualOvertime?.totals,
        },
        lateCome: {
          ...res.data?.report?.lateCome,
        },
        earlyLeave: {
          ...res.data?.report?.earlyLeave,
        },
      };
      this.router.navigate([
        'layout/' + availableRoutes.overtimeManagement + '/' + availableRoutes.viewOvertime + '/' + this.id,
      ]);
    });
  }

  /**
   * this method is responsible for redirecting the user to the edit page if the overtime's status wasn't confirmed
   */
  edit() {
    if (this.isConfirmed == 3) return;
    this.router.navigate(['edit'], { relativeTo: this.route });
  }
}
