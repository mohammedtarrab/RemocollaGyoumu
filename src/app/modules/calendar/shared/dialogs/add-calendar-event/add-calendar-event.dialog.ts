import { Component, Inject, LOCALE_ID, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AbstractControl, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { isNull } from 'lodash';
@Component({
  selector: 'add-calendar-event-dialog-user',
  templateUrl: './add-calendar-event.dialog.html',
  styleUrls: ['./add-calendar-event.dialog.scss'],
})
export class AddCalendarEventDialog implements OnInit {
  accessTranslation = availableRoutes.calendar + '.' + availableRoutes.calendar;
  addCalendarEventFormGroup: UntypedFormGroup;
  checkWeek: boolean | 'both' | 'last' | 'fourth' | 'first' | 'second' | 'third';
  valid = false;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<AddCalendarEventDialog>,
    private fb: UntypedFormBuilder,
    private _adapter: DateAdapter<any>,
    @Inject(LOCALE_ID) private localeId: string
  ) {}
  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
    this.checkLastWeekCondition();
    this.addCalendarEventFormGroup.get('startDate').valueChanges.subscribe(res => {
      this.checkLastWeekCondition();
    });
    this.addCalendarEventFormGroup.get('allDay').valueChanges.subscribe(allDay => {
      if (allDay) {
        this.removeTimeForm();
      } else {
        this.addTimeForm();
      }
    });
  }

  cancel() {
    this.dialogRef.close();
  }
  private initFormGroup() {
    this.addCalendarEventFormGroup = this.fb.group(
      {
        summary: [
          null,
          [
            Validators.required,
            WhiteSpaceValidator.noWhiteSpace,
            (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
          ],
        ],
        startDate: [null, [Validators.required]],
        endDate: [null, [Validators.required]],
        allDay: [true, [Validators.required]],
        recurrencePatternType: [1, [Validators.required]],
        calendar: [null, [Validators.required]],
      }
      // {
      //   validators: [startDateValidator('startTime', 'endTime'), startDateValidator('startDate', 'endDate')],
      // } as AbstractControlOptions
    );
  }
  private updateFormGroup() {
    if (this.data.allDay) {
      this.addCalendarEventFormGroup.patchValue({ ...this.data });
    } else {
      this.addTimeForm();
      this.addCalendarEventFormGroup.patchValue({
        ...this.data,
        startDate: new Date(this.data.startDate),
        endDate: new Date(this.data.endDate),
        startTime: this.data.startDate.getHours() + this.data.startDate.getMinutes() / 60,
        endTime: this.data.endDate.getHours() + this.data.endDate.getMinutes() / 60,
      });
      this.addCalendarEventFormGroup.value.startDate.setHours(0, 0, 0, 0);
      this.addCalendarEventFormGroup.value.endDate.setHours(0, 0, 0, 0);
    }
  }
  getControl(name) {
    return this.addCalendarEventFormGroup.get(name) as UntypedFormControl;
  }
  save() {
    if (!this.addCalendarEventFormGroup.get('allDay').value) {
      this.addCalendarEventFormGroup
        .get('endDate')
        .patchValue(new Date(this.addCalendarEventFormGroup.value.startDate));
      (this.addCalendarEventFormGroup.value.startDate as Date).setHours(
        Math.floor(this.addCalendarEventFormGroup.value.startTime)
      );
      (this.addCalendarEventFormGroup.value.startDate as Date).setMinutes(
        (this.addCalendarEventFormGroup.value.startTime % 1) * 60
      );
      (this.addCalendarEventFormGroup.value.endDate as Date).setHours(
        Math.floor(this.addCalendarEventFormGroup.value.endTime)
      );
      (this.addCalendarEventFormGroup.value.endDate as Date).setMinutes(
        (this.addCalendarEventFormGroup.value.endTime % 1) * 60
      );
    } else {
      (this.addCalendarEventFormGroup.value.endDate as Date).setDate(
        (this.addCalendarEventFormGroup.value.endDate as Date).getDate() + 1
      );
    }
    const data = {
      summary: this.addCalendarEventFormGroup.value.summary,
      startDate: this.addCalendarEventFormGroup.value.startDate,
      endDate: this.addCalendarEventFormGroup.value.endDate,
      allDay: this.addCalendarEventFormGroup.value.allDay,
      recurrencePatternType: this.addCalendarEventFormGroup.value.recurrencePatternType,
      calendar: this.data.calendar.id,
    };
    this.dialogRef.close(data);
  }
  checkEvent() {
    if (this.getControl('allDay').value) {
      if (this.getControl('startDate').value < this.getControl('endDate').value) {
        return true;
      }
    } else {
      if (this.getControl('startTime').value <= this.getControl('endTime').value) {
        return true;
      }
    }
    return false;
  }
  checkLastWeekCondition() {
    const currentDay = new Date(this.addCalendarEventFormGroup.get('startDate').value);
    const dayEnd = new Date(this.addCalendarEventFormGroup.get('startDate').value);
    let dynamicStart: Date;
    let dynamicEnd: Date;

    let startDay = new Date(this.data.monthDateStart).getDate();
    let endDay = new Date(this.data.monthDateEnd).getDate();
    dayEnd.setDate(endDay);
    if (currentDay > dayEnd) {
      dayEnd.setDate(startDay);
      dynamicStart = new Date(dayEnd);
      dayEnd.setDate(endDay);
      dayEnd.setMonth(dayEnd.getMonth() + 1);
      dynamicEnd = new Date(dayEnd);
    } else {
      dynamicEnd = new Date(dayEnd);
      dayEnd.setDate(startDay);
      dayEnd.setMonth(dayEnd.getMonth() - 1);
      dynamicStart = new Date(dayEnd);
    }

    const currentWeekNumber = this.getNumberOfTheWeek(
      this.addCalendarEventFormGroup.get('startDate').value,
      dynamicStart
    );
    const monthWeekNumber = this.getNumberOfTheWeek(dynamicEnd, dynamicStart);
    const startDayAfterSevenDays = new Date(this.addCalendarEventFormGroup.get('startDate').value);
    startDayAfterSevenDays.setDate(startDayAfterSevenDays.getDate() + 7);
    if (currentWeekNumber == 1) this.checkWeek = 'first';
    else if (currentWeekNumber == 2) this.checkWeek = 'second';
    else if (currentWeekNumber == 3) this.checkWeek = 'third';
    else if (startDayAfterSevenDays > dynamicEnd && currentWeekNumber == 4) this.checkWeek = 'both';
    else if (monthWeekNumber !== 4 && currentWeekNumber == 4) this.checkWeek = 'fourth';
    else if (monthWeekNumber == currentWeekNumber) this.checkWeek = 'last';
    else this.checkWeek = false;
  }
  getNumberOfTheWeek(first, second) {
    // const second = new Date(this.data.monthDateStart);
    const x = Math.floor(
      (Date.UTC(first.getFullYear(), first.getMonth(), first.getDate()) -
        Date.UTC(second.getFullYear(), second.getMonth(), second.getDate())) /
        (1000 * 60 * 60 * 24)
    );
    return Math.ceil((x + 1) / 7);
  }
  addTimeForm() {
    this.addCalendarEventFormGroup.addControl('startTime', this.fb.control(0, [Validators.required]));
    this.addCalendarEventFormGroup.addControl('endTime', this.fb.control(0.25, [Validators.required]));
  }
  removeTimeForm() {
    this.addCalendarEventFormGroup.removeControl('startTime');
    this.addCalendarEventFormGroup.removeControl('endTime');
  }
  allDayClick(event) {
    this.addCalendarEventFormGroup.get('startDate').setErrors(null);
    this.addCalendarEventFormGroup.get('endDate').setErrors(null);
  }
  isNull(value) {
    return isNull(value);
  }
}
