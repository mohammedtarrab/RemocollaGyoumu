import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormGroup } from '@angular/forms';
/**
 * Angular component representing a dialog for confirming the sale.
 */
@Component({
  selector: 'confirmation-sale-closed-dialog-user',
  templateUrl: './confirmation-sale-closed.dialog.html',
  styleUrls: ['./confirmation-sale-closed.dialog.scss'],
})
export class ConfirmationSaleChangeStatusDialog implements OnInit {
  accessTranslation = availableRoutes;
  confirmationSaleClosedFormGroup: UntypedFormGroup;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<ConfirmationSaleChangeStatusDialog>
  ) {}

  ngOnInit(): void {}

  cancel() {
    this.dialogRef.close();
  }
  
  save() {
    this.dialogRef.close('save');
  }
}
