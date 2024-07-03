import { Component, OnInit } from '@angular/core';
import { SaleComponent } from '../sale.component';
import { ConfirmationSaleChangeStatusDialog } from '../../../shared/dialogs/confirmation-sale-closed/confirmation-sale-closed.dialog';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { FormArray, FormGroup, UntypedFormGroup } from '@angular/forms';
/** Component for viewing Sales with all children component */
@Component({
  selector: 'app-view-sale',
  templateUrl: './view-sale.component.html',
  styleUrls: ['../sale.component.scss', './view-sale.component.scss'],
})
/**
 * this component is responsible for viewing the all sale details
 */
export class ViewSaleComponent implements OnInit {
  arr = [];
  showConfirmationDialog = false;

  constructor(public sale: SaleComponent) {}

  ngOnInit(): void {}

  /**
   * this method is responsible for deleting the sale by opening delete confirmation dialog
   */
  delete() {
    this.sale.dialog
      .openDialog(DeleteDialogComponent, {
        width: '30vw',
        height: '30vh',
        data: {
          title: 'sale',
          nameToDelete: this.sale.saleFormGroup.value.saleProposal.saleName,
          msg: 'delete-msg',
        },
      })
      .subscribe(res => {
        if (res) {
          this.sale.salesManagementService.deleteSale(this.sale.saleFormGroup.value.id).subscribe(res => {
            this.sale.back();
          });
        }
      });
  }

  /**
   * this method is responsible for changing sale status into closed by opening confirmation dialog
   */
  onChangeStatus(e) {
    const currentStatus = this.sale.saleFormGroup.value?.status;
    let showWarningParagraph = false;
    if (currentStatus === 1 && e.value === 1) {
      this.sale.saleFormGroup.removeControl('saleAccepted');
      this.sale.data.saleAccepted.total_payment = 0;
      this.sale.saleFormGroup.removeControl('saleRejected');
    }
    if (
      ((currentStatus === 4 || currentStatus === 3 || currentStatus === 2) && e.value === 1) ||
      (currentStatus === 3 && e.value === 2) ||
      (currentStatus === 2 && e.value === 3)
    ) {
      this.showConfirmationDialog = true;
      showWarningParagraph = true;
    }

    if ((currentStatus === 2 && e.value === 4) || (currentStatus === 4 && e.value === 2)) {
      this.showConfirmationDialog = true;
      showWarningParagraph = false;
    }

    if ((currentStatus === 2 && e.value === 3) || (currentStatus === 3 && e.value === 2)) {
      this.showConfirmationDialog = false;
      this.sale.salesManagementService.showConfirmationAfterSave = true;
      this.sale.data.saleAccepted.total_payment = 0;
    }

    if (this.showConfirmationDialog)
      this.sale.dialog
        .openDialog(ConfirmationSaleChangeStatusDialog, {
          width: '420px',
          height: showWarningParagraph ? '220px' : '180px',
          data: {
            accessTranslation: this.sale.accessTranslation,
            showWarningParagraph: showWarningParagraph,
            currentStatus: currentStatus,
            newStatus: this.sale.status.value,
          },
        })
        .subscribe(res => {
          this.showConfirmationDialog = false;
          this.sale.salesManagementService.showConfirmationAfterSave = false;
          if (res) {
            this.sale.salesManagementService.updateSaleStatus(+this.sale.saleFormGroup.value.id, e.value).subscribe({
              next: res => {
                this.sale.saleFormGroup.get('status')?.setValue(e.value);
                if ((currentStatus === 2 || currentStatus === 4) && (e.value === 1 || e.value === 3)) {
                  this.sale.saleFormGroup.removeControl('saleAccepted');
                  this.sale.data.saleAccepted.total_payment = 0;
                }
                if (currentStatus === 3 && (e.value === 1 || e.value === 2)) {
                  this.sale.saleFormGroup.get('saleRejected')?.reset();
                }
                this.sale.saleFormGroup.get('status')?.updateValueAndValidity();
                this.sale.status.setValue(e.value);
              },
              error: error => {
                this.sale.status.setValue(currentStatus);
              },
            });
          } else {
            this.sale.status.setValue(currentStatus);
          }
        });
  }
}
