import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup } from '@angular/forms';
/**
 * Represents the dialog for unassigning a license.
 */
@Component({
  selector: 'unassign-license-dialog-user',
  templateUrl: './unassign-license.dialog.html',
  styleUrls: ['./unassign-license.dialog.scss'],
})
export class UnassignLicenseDialog implements OnInit {
  unassignLicenseFormGroup: FormGroup;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<UnassignLicenseDialog>,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
  }

  private initFormGroup() {
    this.unassignLicenseFormGroup = this.fb.group({});
  }

  private updateFormGroup() {
    this.unassignLicenseFormGroup.patchValue({ ...this.data });
  }

  cancel() {
    this.dialogRef.close();
  }

  save() {
    this.dialogRef.close(this.unassignLicenseFormGroup.value);
  }
}
