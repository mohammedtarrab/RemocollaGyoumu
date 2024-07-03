import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'm3-add-new-year-dialog',
  templateUrl: './add-new-year-dialog.component.html',
  styleUrls: ['./add-new-year-dialog.component.scss'],
})
export class AddNewYearDialogComponent implements OnInit {
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractTemplate;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<AddNewYearDialogComponent>,
    public translate: TranslateService
  ) {}

  ngOnInit(): void {}
  public addYear(): void {
    this.dialogRef.close('create');
  }
  public cancel(): void {
    this.dialogRef.close();
  }
}
