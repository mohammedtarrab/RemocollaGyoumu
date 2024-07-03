import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
/**
 * Angular component representing a dialog for changing payment status.
 */
@Component({
  selector: 'change-payment-status-dialog-user',
  templateUrl: './change-payment-status.dialog.html',
  styleUrls: ['./change-payment-status.dialog.scss'],
})
export class ChangePaymentStatusDialog implements OnInit {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<ChangePaymentStatusDialog>
  ) {}

  ngOnInit(): void {}

  cancel() {
    this.dialogRef.close();
  }

  save() {
    this.dialogRef.close('save');
  }
}
