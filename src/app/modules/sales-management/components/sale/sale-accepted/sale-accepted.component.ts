import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { SaleComponent } from '../sale.component';
import { SALE_TOKEN } from '../sale-injection-token';
import { SaleStatus } from '../../../interfaces/sale.interface';
import { UntypedFormGroup, FormArray } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ConfirmationSaleChangeStatusDialog } from '../../../shared/dialogs/confirmation-sale-closed/confirmation-sale-closed.dialog';
import { SalesManagementService } from '../../../services/sales-management.service';
/**
 * Component for managing accepted sales.
 */
@Component({
  selector: 'app-sale-accepted',
  templateUrl: './sale-accepted.component.html',
  styleUrls: ['../sale.component.scss', './sale-accepted.component.scss'],
  providers: [
    {
      provide: SALE_TOKEN,
      useExisting: SaleAcceptedComponent,
    },
  ],
})
export class SaleAcceptedComponent implements OnInit, SaleStatus, OnDestroy {
  @Input('mode') mode: 'select' | 'edit' | 'add' = 'add';
  editMode: boolean = false;
  orderDetailsEditMode = false;
  acceptedFormGroup: UntypedFormGroup;
  formControlSubscription: Subscription[] = [];
  data;
  conError: boolean;

  constructor(
    public sale: SaleComponent,
    public salesManagementService: SalesManagementService
  ) {}
  /**
   * this method is responsible for updating the accepted form group by calling API
   */
  save() {
    return this.sale.salesManagementService.updateToAccepted(
      this.sale.saleFormGroup.value,
      this.acceptedFormGroup.value
    );
  }

  cancel() {}

  ngOnInit(): void {
    this.acceptedFormGroup = this.sale?.saleFormGroup?.get('saleAccepted') as UntypedFormGroup;
    this.data = this.acceptedFormGroup.value;
    if (!this.data.companyAge) {
      this.salesManagementService.getDefaultConstructionNumber()?.subscribe(res => {
        this.sale.saleFormGroup.get('saleAccepted')?.patchValue(res, { emitEvent: false });
      });
    }
    this.checkConstructionNumber();
  }

  /**
   * this method is responsible for checking the construction number if it is unique or not
   */
  checkConstructionNumber() {
    let timeout;
    for (let controlName of ['companyAge', 'serialNumber']) {
      const sub = this.acceptedFormGroup.get(controlName).valueChanges.subscribe(res => {
        this.conError = false;
        if (!res) {
          this.acceptedFormGroup.get(controlName).setErrors(null);
          this.acceptedFormGroup.get(controlName).setErrors({ required: true });
        }
        if (this.acceptedFormGroup.get('companyAge')?.errors) {
          delete this.acceptedFormGroup.get('companyAge')?.errors['unique'];
        }
        if (this.acceptedFormGroup.get('serialNumber')?.errors) {
          delete this.acceptedFormGroup.get('serialNumber')?.errors['unique'];
        }
        if (
          this.acceptedFormGroup.get('companyAge')?.errors &&
          Object.keys(this.acceptedFormGroup.get('companyAge')?.errors).length == 0
        )
          this.acceptedFormGroup.get('companyAge').setErrors(null);
        if (
          this.acceptedFormGroup.get('serialNumber')?.errors &&
          Object.keys(this.acceptedFormGroup.get('serialNumber')?.errors).length == 0
        )
          this.acceptedFormGroup.get('serialNumber').setErrors(null);
        clearTimeout(timeout);
        this.sale.salesManagementService.isConstructionNumberLoading;
        if (this.acceptedFormGroup.get('companyAge').valid && this.acceptedFormGroup.get('serialNumber').valid) {
          this.sale.salesManagementService.isConstructionNumberLoading = true;
          timeout = setTimeout(() => {
            this.sale.salesManagementService
              .checkConstructionNumber(
                {
                  companyAge: this.acceptedFormGroup.get('companyAge').value,
                  serialNumber: this.acceptedFormGroup.get('serialNumber').value,
                },
                this.sale.id
              )
              .subscribe({
                next: ({ exists }) => {
                  this.sale.salesManagementService.isConstructionNumberLoading = false;
                  this.conError = false;
                },
                error: error => {
                  if (error.status) {
                    for (let controlName of ['companyAge', 'serialNumber']) {
                      this.acceptedFormGroup.get(controlName).setErrors({ unique: true });
                      this.acceptedFormGroup.get(controlName).markAsTouched();
                    }
                    this.conError = true;
                    this.sale.salesManagementService.isConstructionNumberLoading = false;
                  }
                },
              });
          }, 2000);
        }
      });
      this.formControlSubscription.push(sub);
    }
  }

  /**
   * Method for checking options based on type and value.
   * @param {string} type - Type of options ('order' or 'payment').
   * @param {number | string} value - Value of the option.
   * @returns {string} - Translated option.
   */
  checkOptions(type: string, value: number | string): string {
    if (type == 'order') {
      switch (value) {
        case 1:
          return 'construction';
        case 2:
          return 'other';
        default:
          return '';
      }
    } else {
      switch (value) {
        case 1:
          return 'in-advance';
        case 2:
          return 'not-in-advance';
        default:
          return '';
      }
    }
  }

  /**
   * Method for cancelling the sale status.
   */
  cancelStatus() {
    if (this.sale.salesManagementService.showConfirmationAfterSave) {
      this.sale.status.setValue(this.sale.saleFormGroup.value.status);
      this.sale.salesManagementService.showConfirmationAfterSave = false;
    } else this.sale.status.setValue(this.sale.saleFormGroup.value.status);

    this.sale.saleFormGroup.removeControl('saleAccepted');
  }

  /**
   * Method for saving the sale status.
   */
  saveStatus() {
    if (this.sale.salesManagementService.showConfirmationAfterSave) {
      this.sale.dialog
        .openDialog(ConfirmationSaleChangeStatusDialog, {
          width: '420px',
          height: '220px',
          data: {
            accessTranslation: this.sale.accessTranslation,
            showWarningParagraph: true,
            currentStatus: this.sale.saleFormGroup.value.status,
            newStatus: this.sale.status.value,
          },
        })
        .subscribe(res => {
          this.sale.salesManagementService.showConfirmationAfterSave = false;
          if (res) {
            this.sale.salesManagementService
              .updateToAccepted(this.sale.saleFormGroup.value, this.acceptedFormGroup.value)
              .subscribe({
                next: ({ sale }) => {
                  this.mode = 'edit';
                  this.orderDetailsEditMode = false;
                  this.sale.saleFormGroup.patchValue(sale);
                  this.updateSaleAcceptedArray(sale);
                },
              });
          } else {
            this.sale.salesManagementService.showConfirmationAfterSave = true;
          }
        });
    } else {
      this.sale.salesManagementService
        .updateToAccepted(this.sale.saleFormGroup.value, this.acceptedFormGroup.value)
        .subscribe(({ sale }) => {
          this.mode = 'edit';
          this.orderDetailsEditMode = false;
          this.sale.saleFormGroup.patchValue(sale);
          this.updateSaleAcceptedArray(sale);
        });
    }
  }

  editOrderDetailsCard() {
    this.orderDetailsEditMode = true;
  }

  /**
   * Method for cancelling the order details card.
   */
  cancelOrderDetailsCard() {
    this.orderDetailsEditMode = false;
    this.conError = false;
    this.acceptedFormGroup.patchValue(this.sale.data['saleAccepted'], { emitEvent: false });
    this.updateBusinessKeywordsArray(this.sale.data);
    this.acceptedFormGroup.get('businessKeywordsDelete').setValue([], { emitEvent: false });
  }

  /**
   * this method is responsible for updating order details card data
   */
  saveOrderDetailsCard() {
    if (this.mode == 'edit') {
      this.sale.salesManagementService
        .editOrderDetails(this.sale.id, {
          saleAccepted: {
            order: this.acceptedFormGroup.value.order,
            contractCode: this.acceptedFormGroup.value.contractCode,
            designSheetCode: this.acceptedFormGroup.value.designSheetCode,
            businessKeywords: this.acceptedFormGroup.value.businessKeywords,
            businessKeywordsDelete: this.acceptedFormGroup.value.businessKeywordsDelete,
            companyAge: this.acceptedFormGroup.value.companyAge,
            serialNumber: this.acceptedFormGroup.value.serialNumber,
          },
        })
        .subscribe(({ sale }) => {
          this.orderDetailsEditMode = false;
          this.sale.data['saleAccepted'] = { ...this.sale.data['saleAccepted'], ...sale };
          this.acceptedFormGroup.get('businessKeywordsDelete').setValue([]);
          this.updateBusinessKeywordsArray({ saleAccepted: { ...sale } });
        });
    }
  }

  /**
   * Updates the arrays related to sale accepted data.
   * @param {any} sale - Updated sale data.
   */
  updateSaleAcceptedArray(sale: any): void {
    this.updateContractDetailsArray(sale);
    this.updateBusinessKeywordsArray(sale);
    this.updateAgentsArray(sale);
    this.updatePaymentsArray(sale);
  }

  /**
   * Updates the 'contractDetails' FormArray based on the provided sale data.
   * @param {any} sale - Updated sale data.
   */
  updateContractDetailsArray(sale: any): void {
    // Clear existing contractDetails FormArray.
    (this.acceptedFormGroup.get('contractDetails') as FormArray).clear();

    // Iterate through the 'contractDetails' data in the sale and add new FormGroups to the FormArray.
    sale.saleAccepted['contractDetails'].forEach(formGroupValue => {
      const newFormGroup = this.sale.salesManagementService.buildContractDetailsFormGroup();
      newFormGroup.patchValue(formGroupValue);

      // Push the new FormGroup to the 'contractDetails' FormArray.
      (this.acceptedFormGroup.get('contractDetails') as FormArray).push(newFormGroup);
    });
  }

  /**
   * Updates the 'businessKeywords' FormArray based on the provided sale data.
   * @param {any} sale - Updated sale data.
   */
  updateBusinessKeywordsArray(sale: any): void {
    // Clear existing businessKeywords FormArray.
    (this.acceptedFormGroup.get('businessKeywords') as FormArray).clear();

    // Iterate through the 'businessKeywords' data in the sale and add new FormGroups to the FormArray.
    sale.saleAccepted['businessKeywords'].forEach(formGroupValue => {
      const newFormGroup = this.sale.salesManagementService.buildBusinessKeywordFormGroup();
      newFormGroup.patchValue(formGroupValue, { emitEvent: false });

      // Push the new FormGroup to the 'businessKeywords' FormArray.
      (this.acceptedFormGroup.get('businessKeywords') as FormArray).push(newFormGroup);
    });
  }

  /**
   * Updates the 'agents' FormArray based on the provided sale data.
   * @param {any} sale - Updated sale data.
   */
  updateAgentsArray(sale: any): void {
    // Clear existing agents FormArray.
    (this.acceptedFormGroup.get('agents') as FormArray).clear();

    // Iterate through the 'agents' data in the sale and add new FormGroups to the FormArray.
    sale.saleAccepted['agents'].forEach(formGroupValue => {
      const newFormGroup = this.sale.salesManagementService.buildAgentFormGroup();
      newFormGroup.patchValue(formGroupValue);

      // Push the new FormGroup to the 'agents' FormArray.
      (this.acceptedFormGroup.get('agents') as FormArray).push(newFormGroup);
    });
  }

  /**
   * Updates the 'payments' FormArray based on the provided sale data.
   * @param {any} sale - Updated sale data.
   */
  updatePaymentsArray(sale: any): void {
    // Clear existing payments FormArray.
    (this.acceptedFormGroup.get('payments') as FormArray).clear();

    // Iterate through the 'payments' data in the sale and add new FormGroups to the FormArray.
    sale.saleAccepted['payments'].forEach(formGroupValue => {
      const newFormGroup = this.sale.salesManagementService.buildPaymentFormGroup();
      newFormGroup.patchValue(formGroupValue);

      // Push the new FormGroup to the 'payments' FormArray.
      (this.acceptedFormGroup.get('payments') as FormArray).push(newFormGroup);
    });
  }
  numberWithCommas(str) {
    // Check if string contains decimal point
    if (str) {
      if (typeof str !== 'string') {
        return str.toLocaleString();
      }

      const hasDecimal = str.includes('.');

      // Split the string into integer and decimal parts
      const [integerPart, decimalPart] = str.split('.');

      // Convert integer part to BigInt
      let integerBigInt = BigInt(integerPart);

      // Convert decimal part to BigInt if exists
      let decimalBigInt = decimalPart ? BigInt(decimalPart) : BigInt(0);

      // Combine integer and decimal parts
      let result = integerBigInt.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

      // Add decimal part if exists
      if (hasDecimal) {
        result += '.' + decimalBigInt;
      }
      return result;
    }
  }
  ngOnDestroy(): void {
    for (let sub of this.formControlSubscription) {
      sub.unsubscribe();
    }
  }
}
