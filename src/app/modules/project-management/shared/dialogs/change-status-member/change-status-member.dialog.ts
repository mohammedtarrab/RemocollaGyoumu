import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
/**
 * A confirmation dialog for change team member status (Activate / Deactivate).
 */
@Component({
  selector: 'change-status-member-dialog-user',
  templateUrl: './change-status-member.dialog.html',
  styleUrls: ['./change-status-member.dialog.scss'],
})
export class ChangeStatusMemberDialog implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<ChangeStatusMemberDialog>
  ) {}

  ngOnInit(): void {}

  cancel() {
    this.dialogRef.close();
  }
}
