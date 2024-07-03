import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'group-confirmation-message-dialog-user',
  templateUrl: './group-confirmation-message.dialog.html',
  styleUrls: ['./group-confirmation-message.dialog.scss'],
})
export class GroupConfirmationMessageDialog implements OnInit {
  accessTranslation = availableRoutes;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<GroupConfirmationMessageDialog>
  ) {}

  ngOnInit(): void {}

  cancel() {
    this.dialogRef.close(false);
  }
  save() {
    this.dialogRef.close(true);
  }
}
