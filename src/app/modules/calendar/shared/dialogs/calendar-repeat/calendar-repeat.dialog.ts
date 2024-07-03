import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'calendar-repeat-dialog-user',
  templateUrl: './calendar-repeat.dialog.html',
  styleUrls: ['./calendar-repeat.dialog.scss'],
})
export class CalendarRepeatDialog implements OnInit {
  accessTranslation = availableRoutes;
  calendarRepeatFormGroup: UntypedFormGroup;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<CalendarRepeatDialog>,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
  }

  cancel() {
    this.dialogRef.close();
  }
  private initFormGroup() {
    this.calendarRepeatFormGroup = this.fb.group({
      flag: [1, Validators.required],
    });
  }
  save() {
    this.dialogRef.close(this.calendarRepeatFormGroup.get('flag').value);
  }
}
