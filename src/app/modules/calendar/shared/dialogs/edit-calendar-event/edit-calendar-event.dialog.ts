import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormBuilder, UntypedFormGroup, UntypedFormControl, Validators, AbstractControl } from '@angular/forms';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { isNull } from 'lodash';

@Component({
  selector: 'edit-calendar-event-dialog-user',
  templateUrl: './edit-calendar-event.dialog.html',
  styleUrls: ['./edit-calendar-event.dialog.scss'],
})
export class EditCalendarEventDialog implements OnInit {
  accessTranslation = availableRoutes.calendar + '.' + availableRoutes.calendar;
  editCalendarEventFormGroup: UntypedFormGroup;
  checkWeek: boolean | 'both' | 'last' | 'fourth' | 'first' | 'second' | 'third';
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<EditCalendarEventDialog>,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
    this.checkLastWeekCondition();
    this.editCalendarEventFormGroup.get('startDate').valueChanges.subscribe(res => {
      this.checkLastWeekCondition();
    });
    this.editCalendarEventFormGroup.get('allDay').valueChanges.subscribe(allDay => {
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
    this.editCalendarEventFormGroup = this.fb.group({
      id: [null],
      summary: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
        ],
      ],
      startTime: [0, [Validators.required]],
      startDate: [null, [Validators.required]],
      endTime: [0.25, [Validators.required]],
      endDate: [null, [Validators.required]],
      allDay: [true, [Validators.required]],
      recurrencePatternType: [1, [Validators.required]],
      calendar: [null, Validators.required],
    });
  }
  private updateFormGroup() {
    if (this.data.allDay) {
      this.editCalendarEventFormGroup.patchValue({ ...this.data });
    } else {
      this.addTimeForm();
      this.editCalendarEventFormGroup.patchValue({
        ...this.data,
        startTime: this.data.startDate.getHours() + this.data.startDate.getMinutes() / 60,
        endTime: this.data.endDate.getHours() + this.data.endDate.getMinutes() / 60,
      });
    }
  }
  getControl(name) {
    return this.editCalendarEventFormGroup.get(name) as UntypedFormControl;
  }
  save() {
    if (!this.editCalendarEventFormGroup.get('allDay').value) {
      this.editCalendarEventFormGroup
        .get('endDate')
        .patchValue(new Date(this.editCalendarEventFormGroup.value.startDate));
      (this.editCalendarEventFormGroup.value.startDate as Date).setHours(
        Math.floor(this.editCalendarEventFormGroup.value.startTime)
      );
      (this.editCalendarEventFormGroup.value.startDate as Date).setMinutes(
        (this.editCalendarEventFormGroup.value.startTime % 1) * 60
      );
      (this.editCalendarEventFormGroup.value.endDate as Date).setHours(
        Math.floor(this.editCalendarEventFormGroup.value.endTime)
      );
      (this.editCalendarEventFormGroup.value.endDate as Date).setMinutes(
        (this.editCalendarEventFormGroup.value.endTime % 1) * 60
      );
    } else {
      (this.editCalendarEventFormGroup.value.endDate as Date).setDate(
        (this.editCalendarEventFormGroup.value.endDate as Date).getDate() + 1
      );
    }
    const data = {
      id: this.editCalendarEventFormGroup.value.id,
      summary: this.editCalendarEventFormGroup.value.summary,
      startDate: this.editCalendarEventFormGroup.value.startDate,
      endDate: this.editCalendarEventFormGroup.value.endDate,
      allDay: this.editCalendarEventFormGroup.value.allDay,
      recurrencePatternType: this.editCalendarEventFormGroup.value.recurrencePatternType,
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
  onAllDayChange(event) {
    if (event.checked) {
      this.editCalendarEventFormGroup
        .get('endDate')
        .patchValue(new Date(this.editCalendarEventFormGroup.value.startDate));
    }
  }
  checkFourWeeksCondition() {
    const currentWeekNumber = this.getNumberOfTheWeek(
      this.editCalendarEventFormGroup.get('startDate').value,
      new Date(this.data.monthDateStart)
    );
    const monthWeekNumber = this.getNumberOfTheWeek(
      new Date(this.data.monthDateStart),
      new Date(this.data.monthDateEnd)
    );
    return currentWeekNumber == monthWeekNumber;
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
  checkLastWeekCondition() {
    const currentDay = new Date(this.editCalendarEventFormGroup.get('startDate').value);
    const dayEnd = new Date(this.editCalendarEventFormGroup.get('startDate').value);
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
      this.editCalendarEventFormGroup.get('startDate').value,
      dynamicStart
    );
    const monthWeekNumber = this.getNumberOfTheWeek(dynamicEnd, dynamicStart);
    const startDayAfterSevenDays = new Date(this.editCalendarEventFormGroup.get('startDate').value);
    startDayAfterSevenDays.setDate(startDayAfterSevenDays.getDate() + 7);
    if (currentWeekNumber == 1) this.checkWeek = 'first';
    else if (currentWeekNumber == 2) this.checkWeek = 'second';
    else if (currentWeekNumber == 3) this.checkWeek = 'third';
    else if (startDayAfterSevenDays > dynamicEnd && currentWeekNumber == 4) this.checkWeek = 'both';
    else if (monthWeekNumber !== 4 && currentWeekNumber == 4) this.checkWeek = 'fourth';
    else if (monthWeekNumber == currentWeekNumber) this.checkWeek = 'last';
    else this.checkWeek = false;
  }
  addTimeForm() {
    this.editCalendarEventFormGroup.addControl('startTime', this.fb.control(0, [Validators.required]));
    this.editCalendarEventFormGroup.addControl('endTime', this.fb.control(0.25, [Validators.required]));
  }
  removeTimeForm() {
    this.editCalendarEventFormGroup.removeControl('startTime');
    this.editCalendarEventFormGroup.removeControl('endTime');
  }
  isNull(value) {
    return isNull(value);
  }
}
