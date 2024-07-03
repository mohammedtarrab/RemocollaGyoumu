import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ViewContractService } from '../../services/view-contract.service';
/**
 * This dialog allows users to add a new year for contract templates.
 */
@Component({
  selector: 'app-change-contract-status-dialog',
  templateUrl: './change-contract-status-dialog.component.html',
  styleUrls: ['./change-contract-status-dialog.component.scss'],
})
export class ChangeContractStatusDialog implements OnInit {
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractList;
  public dateForm: UntypedFormGroup;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { status: 2 | 5; date: any },
    private dialogRef: MatDialogRef<ChangeContractStatusDialog>,
    private fb: UntypedFormBuilder,
    public viewContractService: ViewContractService
  ) {
    this.dateForm = this.fb.group({
      year: [null, Validators.required],
      month: [null, Validators.required],
      day: [null, Validators.required],
    });
  }

  ngOnInit(): void {
    this.viewContractService.date;
  }

  /**
   * Method triggered when the user clicks the "Save" button.
   * Closes the dialog with the selected date value.
   */
  public save(): void {
    this.dialogRef.close(this.dateForm.value);
  }

  /**
   * Method triggered when the user clicks the "Cancel" button.
   * Closes the dialog without changing the contract status.
   */
  public cancel(): void {
    this.dialogRef.close();
  }
}
