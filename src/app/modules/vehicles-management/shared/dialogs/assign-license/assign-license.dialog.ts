import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { licenseClassValues } from '../../enums/license-class';
/**
 * This component represents a dialog for assigning a license to a driver.
 */
@Component({
  selector: 'm7-assign-license-dialog-user',
  templateUrl: './assign-license.dialog.html',
  styleUrls: ['./assign-license.dialog.scss'],
})
export class AssignLicenseDialog implements OnInit {
  assignLicenseFormGroup: FormGroup;
  licenseClassValues = licenseClassValues;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<AssignLicenseDialog>,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
  }

  /**
   * this method responsible for initializing the form group
   */
  private initFormGroup() {
    this.assignLicenseFormGroup = this.fb.group({
      driver: [null, Validators.required],
      licenseNumber: [null, Validators.required],
      driversLicense: [null, Validators.required],
      licenseClass: [1, Validators.required],
    });
  }

  /**
   * this method responsible for updating form group values
   */
  private updateFormGroup() {
    this.assignLicenseFormGroup.patchValue({ ...this.data });
  }
  cancel() {
    this.dialogRef.close();
  }

  /**
   * this method responsible for closing the dialog and passing data to the father component
   */
  save() {
    this.dialogRef.close(this.assignLicenseFormGroup.value);
  }
}
