import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormGroup } from '@angular/forms';

@Component({
  selector: 'customer-details-dialog',
  templateUrl: './customer-details.dialog.html',
  styleUrls: ['./customer-details.dialog.scss'],
})
export class CustomerDetailsDialog implements OnInit {
  accessTranslation = availableRoutes;
  customerDetailsFormGroup: UntypedFormGroup;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { customer: any; editMode?: boolean },
    private dialogRef: MatDialogRef<CustomerDetailsDialog>
  ) {}

  ngOnInit(): void {}

  cancel() {
    this.dialogRef.close();
  }
}
