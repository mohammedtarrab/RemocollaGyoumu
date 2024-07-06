import { Component, Inject, OnInit } from '@angular/core';
import { AbstractControlOptions, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { JoinDate } from 'src/app/shared/validators/date.validator';
import { PersonalInfo } from '../../personal-info.interface';

/**
 * Component representing the Resign Dialog for handling resignations in the employee details page.
 */
@Component({
  selector: 'epm-resign-dialog',
  templateUrl: './resign.dialog.html',
  styleUrls: ['./resign.dialog.scss'],
})
export class ResignDialog implements OnInit {
  formDate: UntypedFormGroup;
  public accessTranslation =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.profile-info.resign-dialog';
  constructor(
    @Inject(MAT_DIALOG_DATA)
    private data: {
      person: PersonalInfo;
      epm_id: number;
      infoForm: UntypedFormGroup;
    },
    private fb: UntypedFormBuilder,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.formDate = this.fb.group(
      {
        year: ['', [Validators.required]],
        month: ['', [Validators.required]],
        day: ['', [Validators.required]],
      },
      {
        validator: JoinDate(this.getControl('joining_date').value),
      } as AbstractControlOptions
    );
    this.formDate.setValue(this.getControl('resigned_date').value);
  }

  /**
   * Retrieves the control from the infoForm based on the provided field.
   * @param {string} field - The field for which the control is retrieved.
   * @return {AbstractControl} The form group control for the specified field.
   */
  getControl(field: string) {
    return this.data.infoForm.get(field);
  }

  /**
   * Retrieves the person data.
   * @return {PersonalInfo} The person information.
   */
  getData(): PersonalInfo {
    return this.data.person;
  }

  /**
   * Closes all open dialogs.
   */
  cancel() {
    this.dialog.closeAll();
  }

  /**
   * Applies the resignation based on the selected resignation date.
   */
  applyResign() {
    if (this.formDate.valid) {
      this.getControl('resigned_date').patchValue(this.formDate.value);
      this.getControl('employee_state').setValue(3);
      this.getControl('start').reset();
      this.getControl('end').reset();
      this.getControl('joining_date').setErrors(null);
      this.cancel();
    }
  }
}
