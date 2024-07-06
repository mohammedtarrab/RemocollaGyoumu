import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormControl, FormGroup } from '@angular/forms';
import { SalesManagementService } from '../../../services/sales-management.service';
import * as moment from 'moment';
import { CustomDate } from 'src/app/shared/components/datepicker/datepicker.interface';
/**
 * Angular component representing a dialog for sale payments operations.
 */
@Component({
  selector: 'sale-payments-operations-dialog-user',
  templateUrl: './sale-payments-operations.dialog.html',
  styleUrls: ['./sale-payments-operations.dialog.scss'],
})
export class SalePaymentsOperationsDialog implements OnInit {
  salePaymentsOperationsFormGroup: FormGroup;
  nameControl: FormControl<string>;
  dateQuery: CustomDate = {
    year: null,
    month: null,
  };
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<SalePaymentsOperationsDialog>,
    private salesManagementService: SalesManagementService
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
    if (this.data.paymentDate) {
      this.dateQuery['year'] = +moment(this.data.paymentDate).format('yyyy');
      this.dateQuery['month'] = +moment(this.data.paymentDate).format('MM');
    }
  }

  private initFormGroup() {
    this.nameControl = new FormControl<string>(null);
    this.salePaymentsOperationsFormGroup = this.salesManagementService.buildPaymentFormGroup();
  }

  private updateFormGroup() {
    this.salePaymentsOperationsFormGroup.patchValue({ ...this.data });
    if (this.salePaymentsOperationsFormGroup.value?.file?.name)
      this.nameControl.setValue(this.salePaymentsOperationsFormGroup.value.file.name);
    if (this.salePaymentsOperationsFormGroup.value?.file?.fileName)
      this.nameControl.setValue(this.salePaymentsOperationsFormGroup.value.file.fileName);
  }

  cancel() {
    this.dialogRef.close();
  }
  save() {
    if (this.data.isModeEdit) {
      if (this.data.editMode) {
        this.salesManagementService
          .editPayment(
            this.salePaymentsOperationsFormGroup.value.id,
            this.datePatcher(this.salePaymentsOperationsFormGroup.value)
          )
          .subscribe(data => {
            this.dialogRef.close(data);
          });
      } else {
        this.salesManagementService
          .addPayment(this.data.saleId, this.datePatcher(this.salePaymentsOperationsFormGroup.value))
          .subscribe(data => {
            this.dialogRef.close(data);
          });
      }
    } else {
      this.dialogRef.close(this.salePaymentsOperationsFormGroup.value);
    }
  }

  addFile(e) {
    if (e.target.files) {
      this.nameControl.setErrors(null);
      this.nameControl.markAsTouched();
      const file = e.target.files;
      const size = file[0].size / 1000000;
      const length = file[0].name.length;
      this.nameControl.setValue(file[0].name);
      if (length > 191) this.nameControl.setErrors({ file_max_length: 191 });
      if (size > 10) this.nameControl.setErrors({ file_max_size: 10 });
      if (this.nameControl.invalid) return;

      // const formData = new FormData();
      // formData.append('file', file[0]);
      this.salePaymentsOperationsFormGroup.get('file').setValue(file[0]);
    }
  }

  resetFile() {
    this.nameControl.reset();
    this.salePaymentsOperationsFormGroup.get('file').setValue(null);
  }

  datePatcher(data) {
    return {
      ...data,
      paymentDate: moment(data.paymentDate).format('yyyy-MM'),
      issueDate: this.formatDate(data.issueDate),
    };
  }

  formatDate(date) {
    return date ? moment(date).format('yyyy-MM-DD') : null;
  }

  updateDate(date: CustomDate) {
    if (date.month && date.year) {
      this.salePaymentsOperationsFormGroup
        .get(`paymentDate`)
        .patchValue(moment(`${date.year}-${date.month}`).format('yyyy-MM'));
    }
  }
}
