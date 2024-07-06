import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
@Component({
  selector: 'app-flags-dialog',
  templateUrl: './flags-dialog.component.html',
  styleUrls: ['./flags-dialog.component.scss'],
})
export class FlagsDialogComponent {
  accessTranslation = availableRoutes.accountsManagement + '.' + availableRoutes.accountsList;

  constructor(
    public matDialogRef: MatDialogRef<FlagsDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public status: any
  ) {}
}
