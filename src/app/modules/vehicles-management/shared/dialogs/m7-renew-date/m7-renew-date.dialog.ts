import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VehiclesManagementService } from '../../../services/vehicles-management.service';
/**
 * This component represents a dialog for renewing the expiration date of a specific item.
 */
@Component({
  selector: 'm7-renew-date-dialog-user',
  templateUrl: './m7-renew-date.dialog.html',
  styleUrls: ['./m7-renew-date.dialog.scss'],
})
export class M7RenewDateDialog implements OnInit {
  m7RenewDateFormGroup: FormGroup;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<M7RenewDateDialog>,
    private fb: FormBuilder,
    private vehiclesManagementService: VehiclesManagementService
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
  }

  private initFormGroup() {
    this.m7RenewDateFormGroup = this.fb.group({
      expirationDate: [null, Validators.required],
    });
  }

  private updateFormGroup() {
    this.m7RenewDateFormGroup.patchValue({ ...this.data });
  }

  cancel() {
    this.dialogRef.close();
  }

  save() {
    this.vehiclesManagementService
      .renewDate(this.data.id, this.m7RenewDateFormGroup.value, this.data.columnName)
      .subscribe(res => {
        this.dialogRef.close(res);
      });
  }
}
