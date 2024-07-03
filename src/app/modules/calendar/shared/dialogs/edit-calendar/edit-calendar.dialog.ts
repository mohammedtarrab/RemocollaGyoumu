import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'edit-calendar-dialog-user',
  templateUrl: './edit-calendar.dialog.html',
  styleUrls: ['../add-calendar/add-calendar.dialog.scss'],
})
export class EditCalendarDialog implements OnInit {
  accessTranslation = availableRoutes;
  editCalendarFormGroup: UntypedFormGroup;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<EditCalendarDialog>,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {}

  cancel() {
    this.dialogRef.close();
  }
  save() {
    this.dialogRef.close('save');
  }
}
