import { Component, Input, OnInit } from '@angular/core';
import { FormArray } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import * as moment from 'moment';
import { SalesManagementService } from 'src/app/modules/sales-management/services/sales-management.service';
import { ContractDetailsOperationsDialog } from 'src/app/modules/sales-management/shared/dialogs/contract-details-operations/contract-details-operations.dialog';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { SaleAcceptedComponent } from '../sale-accepted.component';
import { SaleComponent } from '../../sale.component';
/**
 * Component for managing contract details in a sale.
 */
@Component({
  selector: 'm34-contract-details',
  templateUrl: './contract-details.component.html',
  styleUrls: ['./contract-details.component.scss'],
})
export class ContractDetailsComponent implements OnInit {
  /**
   * The mode of the component ('edit', 'select', 'add').
   */
  @Input('mode') mode: 'edit' | 'select' | 'add' = 'add';
  /**
   * The ID of the sale.
   */
  @Input('id') saleId: number;

  /**
   * Form array for managing contract details.
   */
  @Input('contractDetailsFormArray') formArray: any;

  /**
   * Translation access key for contract details.
   */
  @Input('accessTranslation') accessTranslation: string;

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
    private salesManagement: SaleAcceptedComponent,
    public sale: SaleComponent

  ) {
  }
  
  ngOnInit(): void {

  }

  /**
   * Event handler for adding contract details, After opens a dialog to add new contract details.
   */
  onAddContractDetails() {
    this.dialogService
      .openDialog(ContractDetailsOperationsDialog, {
        width: '600px',
        height: '375px',
        data: {
          accessTranslation: this.accessTranslation,
          editMode: false,
          saleId: this.saleId,
        },
      })
      .subscribe(data => {
        if (data) {
          if (this.saleId && this.mode == 'edit') {
            this.salesManagementService.addContractDetails(this.saleId, this.datePatcher(data)).subscribe(data => {
              this.updateArray(data?.contractDetails);
              this.salesManagement.acceptedFormGroup.get('paymentCalculation').setValue(data?.paymentCalculation);
            });
          } else {
            const newContractDetails = this.salesManagementService.buildContractDetailsFormGroup();
            newContractDetails.patchValue(this.datePatcher(data));
            this.getFormArray.insert(0, newContractDetails);
          }
        }
      });
  }

  /**
   * Event handler for editing contract details, After opens a dialog to edit existing contract details.
   * @param {any} node - The contract details data to be edited.
   */
  onEditContractDetails(node) {
    this.dialogService
      .openDialog(ContractDetailsOperationsDialog, {
        width: '600px',
        height: '375px',
        data: {
          accessTranslation: this.accessTranslation,
          editMode: true,
          ...node.value,
        },
      })
      .subscribe(data => {
        if (data) {
          if (this.mode == 'edit') {
            this.salesManagementService.editContractDetails(data.id, this.datePatcher(data)).subscribe(data => {
              this.updateArray(data?.contractDetails);
              this.salesManagement.acceptedFormGroup.get('paymentCalculation').setValue(data?.paymentCalculation);
            });
          } else {
            node.patchValue(this.datePatcher(data));
          }
        }
      });
  }

  /**
   * Event handler for deleting contract details.
   * Opens a confirmation dialog and deletes contract details.
   * @param {FormGroup} formGroup - The form group representing the contract details.
   * @param {number} index - The index of the contract details in the form array.
   */
  onDeleteContractDetails(formGroup, index) {
    if (this.mode == 'edit') {
      this.dialogService
        .openDialog(DeleteDialogComponent, {
          width: '25rem',
          height: '15.625rem',
          data: {
            title: 'contract-details',
            msg: 'contract-details-msg',
          },
        })
        .subscribe(data => {
          if (data) {
            this.salesManagementService.deleteContractDetails(formGroup.get('id').value).subscribe(data => {
              this.updateArray(data?.contractDetails);
              this.salesManagement.acceptedFormGroup.get('paymentCalculation').setValue(data?.paymentCalculation);
            });
          }
        });
    } else {
      this.getFormArray.removeAt(index);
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
      constructionStartDate: this.formatDate(data.constructionStartDate),
      constructionEndDate: this.formatDate(data.constructionEndDate),
      contractDate: this.formatDate(data.contractDate),
    };
  }

  /**
   * Updates the form array with new contract details.
   * @param {any} data - The new contract details data.
   */
  updateArray(data) {
    this.getFormArray.clear();
    data.forEach(formGroupValue => {
      const newFormGroup = this.salesManagementService.buildContractDetailsFormGroup();
      newFormGroup.patchValue(formGroupValue);
      this.getFormArray.push(newFormGroup);
    });
  }
}
