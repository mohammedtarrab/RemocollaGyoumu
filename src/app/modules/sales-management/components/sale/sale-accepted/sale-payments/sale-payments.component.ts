import { Component, Input } from '@angular/core';
import { FormArray } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import * as moment from 'moment';
import { availableRoutes } from 'src/app/core/constants/routes';
import { SalesManagementService } from 'src/app/modules/sales-management/services/sales-management.service';
import { ChangePaymentStatusDialog } from 'src/app/modules/sales-management/shared/dialogs/change-payment-status/change-payment-status.dialog';
import { SalePaymentsOperationsDialog } from 'src/app/modules/sales-management/shared/dialogs/sale-payments-operations/sale-payments-operations.dialog';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { SaleAcceptedComponent } from '../sale-accepted.component';
import { SaleComponent } from '../../sale.component';
/**
 * Component for managing sale payments in a sale.
 */
@Component({
  selector: 'm34-sale-payments',
  templateUrl: './sale-payments.component.html',
  styleUrls: ['./sale-payments.component.scss'],
})
export class SalePaymentsComponent {
  @Input('mode') mode: 'edit' | 'select' | 'add' = 'add';
  @Input('id') saleId: number;
  @Input('paymentsFormArray') formArray: any;
  @Input('accessTranslation') accessTranslation: string;
  @Input('finalBillAmount') finalBillAmount;

  get getFormArray() {
    return this.formArray as FormArray;
  }
  get getFormArrayControllers() {
    return (this.formArray as FormArray).controls;
  }

  constructor(
    private dialogService: DialogService,
    public translate: TranslateService,
    private salesManagementService: SalesManagementService,
    private dialog: DialogService,
    private salesManagement: SaleAcceptedComponent,
    public sale: SaleComponent
  ) {}

  ngOnInit(): void {}

  /**
   * Event handler for adding sale payments, After opens a dialog to add new sale payments.
   */
  onAddPayment() {
    this.dialogService
      .openDialog(SalePaymentsOperationsDialog, {
        width: '600px',
        height: '450px',
        data: {
          accessTranslation: this.accessTranslation,
          editMode: false,
          isModeEdit: !!(this.saleId && this.mode == 'edit'),
          saleId: this.saleId,
        },
      })
      .subscribe(data => {
        if (data) { 
          if (this.saleId && this.mode == 'edit') {
            this.updateArray(data?.payments);
            this.salesManagement.acceptedFormGroup.get('paymentCalculation').setValue(data?.paymentCalculation);
            this.sale.data.saleAccepted.total_payment = +data.total_payment;
          } else {
            const newPayment = this.salesManagementService.buildPaymentFormGroup();
            newPayment.patchValue(this.datePatcher(data));
            this.getFormArray.insert(0, newPayment);
            this.getFormArray.setValue(this.sortPaymentOnDates(this.getFormArray.value));
            if (this.sale.data?.saleAccepted) this.sale.data.saleAccepted.total_payment += +data.amount;
            else this.sale.data = { saleAccepted: { total_payment: +data.amount } };
          }
        }
      });
  }
  sortPaymentOnDates(rows: any[]) {
    return rows.sort(function (a, b) {
      a = a.paymentDate.split('-').reverse().join('');
      b = b.paymentDate.split('-').reverse().join('');
      return a < b ? 1 : a > b ? -1 : 0;
    });
  }
  /**
   * Event handler for editing sale payments, After opens a dialog to edit existing sale payments.
   * @param {FormGroup} node - The form group representing the sale payment.
   */
  onEditPayment(node) {
    this.dialogService
      .openDialog(SalePaymentsOperationsDialog, {
        width: '600px',
        height: '450px',
        data: {
          accessTranslation: this.accessTranslation,
          editMode: true,
          isModeEdit: !!(this.mode == 'edit'),
          saleId: this.saleId,
          ...node.value,
        },
      })
      .subscribe(data => {
        if (data) {
          if (this.mode == 'edit') {
            this.updateArray(data?.payments);
            this.salesManagement.acceptedFormGroup.get('paymentCalculation').setValue(data?.paymentCalculation);
            this.sale.data.saleAccepted.total_payment = +data.total_payment;
          } else {
            this.sale.data.saleAccepted.total_payment -= +node.value.amount;
            node.patchValue(this.datePatcher(data));
            this.sale.data.saleAccepted.total_payment += +node.value.amount;
            this.getFormArray.setValue(this.sortPaymentOnDates(this.getFormArray.value));
          }
        }
      });
  }

  /**
   * Event handler for deleting sale payments.
   * Opens a confirmation dialog and deletes sale payments.
   * @param {FormGroup} formGroup - The form group representing the sale payment.
   * @param {number} index - The index of the sale payment in the form array.
   */
  onDeletePayment(formGroup, index) {
    if (this.mode == 'edit') {
      this.dialogService
        .openDialog(DeleteDialogComponent, {
          width: '25rem',
          height: '15.625rem',
          data: {
            title: 'payment',
            msg: 'payment-msg',
          },
        })
        .subscribe(data => {
          if (data) {
            this.salesManagementService.deletePayment(formGroup.get('id').value).subscribe(data => {
              this.updateArray(data?.payments);
              this.salesManagement.acceptedFormGroup.get('paymentCalculation').setValue(data?.paymentCalculation);
              this.sale.data.saleAccepted.total_payment = +data.total_payment;
            });
          }
        });
    } else {
      this.getFormArray.removeAt(index);
      this.sale.data.saleAccepted.total_payment -= +formGroup?.value?.amount;
      this.getFormArray.setValue(this.sortPaymentOnDates(this.getFormArray.value));
    }
  }

  /**
   * Formats a date to the 'yyyy-MM-DD' format.
   * @param {Date} date - The date to be formatted.
   * @returns {string} - The formatted date string.
   */
  formatDate(date) {
    return date ? moment(date).format('yyyy-MM-DD') : null;
  }

  /**
   * Patches dates in the data object for consistent formatting.
   * @param {any} data - The data object containing dates.
   * @returns {any} - The data object with formatted dates.
   */
  datePatcher(data) {
    return {
      ...data,
      paymentDate: moment(data.paymentDate).format('yyyy-MM'),
      issueDate: this.formatDate(data.issueDate),
    };
  }

  /**
   * Updates the form array with new contract details.
   * @param {any} data - The new contract details data.
   */
  updateArray(data) {
    this.getFormArray.clear();
    data.forEach(formGroupValue => {
      const newFormGroup = this.salesManagementService.buildPaymentFormGroup();
      newFormGroup.patchValue(formGroupValue);
      this.getFormArray.push(newFormGroup);
    });
  }

  /**
   * Gets the file name.
   * @param {any} file - The file object.
   * @returns {string} - The file name.
   */
  getFileName(file) {
    if (!file) {
      return '';
    }
    if (file.id) {
      return file.fileName;
    }
    if (file?.name) {
      return file.name;
    }
    return '';
  }

  /**
   * Event handler for changing the payment status.
   * @param {any} status - The new payment status.
   * @param {FormGroup} formGroup - The form group representing the sale payment.
   */
  statusChange(status, formGroup) {
    if (this.mode == 'edit') {
      status.value == 1 ? formGroup.get('status').setValue(2) : formGroup.get('status').setValue(1);
      this.dialog
        .openDialog(ChangePaymentStatusDialog, {
          width: '400px',
          height: '250px',
          data: {
            accessTranslation: availableRoutes.salesManagement + '.' + availableRoutes.salesPayments,
          },
        })
        .subscribe(res => {
          if (res) {
            this.salesManagementService.changePaymentStatus(formGroup.value.id, status.value).subscribe(res => {
              formGroup.get('status').setValue(status.value);
            });
          }
        });
    } else {
      formGroup.get('status').setValue(status.value);
    }
  }

  /**
   * Gets the status form control from a form group.
   * @param {FormGroup} formGroup - The form group representing the sale payment.
   * @returns {AbstractControl} - The status form control.
   */
  getStatusFormControl(formGroup) {
    return formGroup.get('status');
  }
}
