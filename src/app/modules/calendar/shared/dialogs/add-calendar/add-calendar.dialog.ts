import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'add-calendar-dialog-user',
  templateUrl: './add-calendar.dialog.html',
  styleUrls: ['./add-calendar.dialog.scss'],
})
export class AddCalendarDialog implements OnInit {
  accessTranslation = availableRoutes;
  addCalendarFormGroup: UntypedFormGroup;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<AddCalendarDialog>,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
  }
  selectColor(color, colorsRef) {
    this.addCalendarFormGroup.get('color').setValue(color);
    colorsRef.closeMenu();
  }
  cancel() {
    this.dialogRef.close();
  }
  private initFormGroup() {
    if (!this.data.isMyCalendar) {
      this.addCalendarFormGroup = this.fb.group({
        color: ['#d50000', Validators.required],
        calendarableId: [null, Validators.required],
      });
    }
  }
  save() {
    if (this.data.isMyCalendar) {
      this.dialogRef.close('create');
    } else {
      this.dialogRef.close(this.addCalendarFormGroup.value);
    }
  }
  getControl() {
    return this.addCalendarFormGroup.get('calendarableId') as UntypedFormControl;
  }
}
