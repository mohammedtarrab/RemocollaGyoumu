import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormGroup } from '@angular/forms';
import { SalesManagementService } from '../../../services/sales-management.service';
import { Subscription } from 'rxjs';
/**
 * Angular component representing a dialog for sale agents operations.
 */
@Component({
  selector: 'sale-agents-operations-dialog-user',
  templateUrl: './sale-agents-operations.dialog.html',
  styleUrls: ['./sale-agents-operations.dialog.scss'],
})
export class SaleAgentsOperationsDialog implements OnInit {
  saleAgentsOperationsFormGroup: FormGroup;
  sub$: Subscription;
  isEmpty: boolean = true;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<SaleAgentsOperationsDialog>,
    private salesManagementService: SalesManagementService
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
    this.watchFormChanges();
  }

  watchFormChanges() {
    this.isEmpty = this.checkFormGroupEmpty();
    this.sub$ = this.saleAgentsOperationsFormGroup.valueChanges.subscribe(v => {
      this.isEmpty = this.checkFormGroupEmpty();
    });
  }

  private initFormGroup() {
    this.saleAgentsOperationsFormGroup = this.salesManagementService.buildAgentFormGroup();
  }

  private updateFormGroup() {
    this.saleAgentsOperationsFormGroup.patchValue({ ...this.data });
  }

  cancel() {
    this.dialogRef.close();
  }

  save() {
    if (!this.isEmpty) this.dialogRef.close(this.saleAgentsOperationsFormGroup.value);
  }

  // isSomeValuesFilled() {
  //   return Object.keys(this.saleAgentsOperationsFormGroup.controls).some(
  //     controlName => this.saleAgentsOperationsFormGroup.controls[controlName].value
  //   );
  // }

  checkFormGroupEmpty(): boolean {
    const formGroup = this.saleAgentsOperationsFormGroup;
    for (const controlName in formGroup.controls) {
      if (
        formGroup.controls[controlName].value !== undefined &&
        formGroup.controls[controlName].value !== null &&
        formGroup.controls[controlName].value !== '' &&
        typeof formGroup.controls[controlName].value === 'string' &&
        formGroup.controls[controlName].value?.trim() !== ''
      )
        return false;
    }
    return true;
  }
}
