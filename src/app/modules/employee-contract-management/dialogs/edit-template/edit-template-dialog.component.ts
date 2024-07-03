import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
/**
 * Component representing the "Edit Template" dialog for employee contract management.
 */
@Component({
  selector: 'm3-edit-template-dialog',
  templateUrl: './edit-template-dialog.component.html',
  styleUrls: ['./edit-template-dialog.component.scss'],
})
export class EditTemplateDialogComponent implements OnInit {
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractTemplate;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<EditTemplateDialogComponent>,
    public translate: TranslateService
  ) {}

  ngOnInit(): void {}

  public edit(): void {
    this.dialogRef.close(true);
  }

  public cancel(): void {
    this.dialogRef.close();
  }
}
