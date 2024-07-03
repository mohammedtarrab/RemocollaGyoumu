import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormGroup } from '@angular/forms';
import { SalesManagementService } from '../../../services/sales-management.service';
import { finalize } from 'rxjs';
/**
 * Angular component representing a dialog for contract details operations.
 */
@Component({
  selector: 'contract-details-operations-dialog-user',
  templateUrl: './contract-details-operations.dialog.html',
  styleUrls: ['./contract-details-operations.dialog.scss'],
})
export class ContractDetailsOperationsDialog implements OnInit {
  contractDetailsOperationsFormGroup: FormGroup;
  loader: boolean = false;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<ContractDetailsOperationsDialog>,
    private salesManagementService: SalesManagementService
  ) {}

  ngOnInit(): void {
    // if (!this.data?.editMode) this.getLastConstructionDate();
    this.initFormGroup();
    this.contractDetailsOperationsFormGroup.get('constructionStartDate').valueChanges.subscribe(res => {
      if (res) {
        this.contractDetailsOperationsFormGroup.get('constructionEndDate').enable();
        this.contractDetailsOperationsFormGroup.get('constructionEndDate').patchValue(this.data.constructionEndDate);
      }
    });
    this.updateFormGroup();
    // this.contractDetailsOperationsFormGroup.get('constructionEndDate').disable();
  }

  getLastConstructionDate() {
    this.loader = true;
    this.salesManagementService
      .getLastConstructionDate(this.data.saleId)
      .pipe(
        finalize(() => {
          this.loader = false;
        })
      )
      .subscribe(res => {
        if (res.start) this.contractDetailsOperationsFormGroup.get('constructionStartDate').setValue(res.start);
        if (res.end) {
          this.contractDetailsOperationsFormGroup.get('constructionEndDate').setValue(res.end);
          this.contractDetailsOperationsFormGroup.get('constructionEndDate').enable();
        }
      });
  }

  private initFormGroup() {
    this.contractDetailsOperationsFormGroup = this.salesManagementService.buildContractDetailsFormGroup();
    this.contractDetailsOperationsFormGroup.get('constructionEndDate').disable();
  }

  private updateFormGroup() {
    this.contractDetailsOperationsFormGroup.patchValue({ ...this.data });
  }

  cancel() {
    this.dialogRef.close();
  }

  save() {
    this.dialogRef.close(this.contractDetailsOperationsFormGroup.value);
  }
}
