import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
/**
 * Component representing the "Edit Template" dialog for employee contract management.
 * This dialog allows Contract manager to edit a contract template.
 */
@Component({
  selector: 'm3-fill-in-contract-dialog',
  templateUrl: './fill-in-contract-dialog.component.html',
  styleUrls: ['./fill-in-contract-dialog.component.scss'],
})
export class FillinContractDialogComponent {
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.unContractedList;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<FillinContractDialogComponent>,
    public translate: TranslateService
  ) {}

  public addYear(): void {
    this.dialogRef.close(this.data.contractId);
  }

  public cancel(): void {
    this.dialogRef.close();
  }
}
