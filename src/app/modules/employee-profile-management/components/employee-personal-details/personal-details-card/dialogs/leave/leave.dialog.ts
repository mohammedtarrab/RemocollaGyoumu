import { Component, Inject } from '@angular/core';
import { AbstractControlOptions, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { JoinDate, MustGreat } from 'src/app/shared/validators/date.validator';
import { PersonalInfo } from '../../personal-info.interface';
/**
 * Component representing the Leave Dialog for applying leave in the employee details page.
 */
@Component({
  selector: 'epm-leave-dialog',
  templateUrl: './leave.dialog.html',
  styleUrls: ['./leave.dialog.scss'],
})
export class LeaveDialog {
  formDate: UntypedFormGroup;
  public accessTranslation =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.profile-info.leave-dialog';
  constructor(
    @Inject(MAT_DIALOG_DATA)
    private data: {
      person: PersonalInfo;
      epm_id: number;
      infoForm: UntypedFormGroup;
    },
    private dialog: MatDialog,
    fb: UntypedFormBuilder
  ) {
    this.formDate = fb.group(
      {
        start: fb.group(
          {
            year: ['', [Validators.required]],
            month: ['', [Validators.required]],
            day: ['', [Validators.required]],
          },
          {
            validator: JoinDate(this.getControl('joining_date').value),
          } as AbstractControlOptions
        ),
        end: fb.group({
          year: ['', [Validators.required]],
          month: ['', [Validators.required]],
          day: ['', [Validators.required]],
        }),
      },
      {
        validator: MustGreat('start', 'end'),
      } as AbstractControlOptions
    );
    this.formDate.get('start').setValue(this.getControl('start').value);
    this.formDate.get('end').setValue(this.getControl('end').value);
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
  getData() {
    return this.data.person;
  }

  /**
   * Applies the leave based on the selected start and end dates.
   */
  applyLeave() {
    if (this.formDate.valid) {
      this.getControl('start').setValue(this.getFormDate('start').value);
      this.getControl('end').setValue(this.getFormDate('end').value);
      this.getControl('employee_state').setValue(2);
      this.getControl('joining_date').setErrors(null);
      this.cancel();
    }
  }

  /**  Retrieves the form date group for the specified field ('start' or 'end'). */
  getFormDate(field: 'start' | 'end') {
    return this.formDate.get(field) as UntypedFormGroup;
  }

  /** Disables the end date field if the provided checkbox value is true, otherwise enables it. */
  newCheck(value) {
    if (value.checked) {
      this.getFormDate('end').disable();
      this.getFormDate('end').setValue({ year: '', month: '', day: '' });
    } else {
      this.getFormDate('end').setValue({ year: '', month: '', day: '' });
      this.getFormDate('end').enable();
    }
  }

  /** Closes all open dialogs. */
  cancel() {
    this.dialog.closeAll();
  }
}
