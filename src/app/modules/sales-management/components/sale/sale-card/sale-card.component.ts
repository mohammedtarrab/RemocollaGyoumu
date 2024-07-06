import { Component, OnInit, Input, ContentChild, OnDestroy } from '@angular/core';
import { SALE_TOKEN } from '../sale-injection-token';
import { SaleStatus } from '../../../interfaces/sale.interface';
import { SalesManagementService } from '../../../services/sales-management.service';
import { SaleComponent } from '../sale.component';
import { ConfirmationSaleChangeStatusDialog } from '../../../shared/dialogs/confirmation-sale-closed/confirmation-sale-closed.dialog';
/**
 * Component representing a sales card for viewing, editing, or selecting.
 * This component provides functionality for handling the edit mode, saving changes,
 * and canceling edits.
 */
@Component({
  selector: 'app-sale-card',
  templateUrl: './sale-card.component.html',
  styleUrls: ['./sale-card.component.scss'],
})
export class SaleCardComponent implements OnInit, OnDestroy {
  /** Flag indicating whether the card is in edit mode. */
  editMode: boolean = false;

  /** The mode of the sale card: 'select', 'add', or 'edit'. */
  @Input() mode: 'select' | 'add' | 'edit';

  /** The name associated with the sale card. */
  @Input() public name: any;

  /** The form group for the sale card. */
  @Input() iFormGroup;

  /** Flag indicating whether the sale has been accepted. */
  @Input('acceptedStatus') acceptedStatus = false;

  /** Reference to the SaleStatus directive, allowing access to sale-specific functionalities. */
  @Input() is_proposal: boolean = false;
  @ContentChild(SALE_TOKEN, { static: true }) Sale: SaleStatus;

  constructor(
    public salesManagementService: SalesManagementService,
    public sale: SaleComponent
  ) {}

  /**
   * Handles setting the initial edit mode based on the component's properties.
   */
  ngOnInit(): void {
    if (!this.acceptedStatus) {
      if (this.mode) {
        this.Sale.editMode = this.editMode = true;
      }
    }
  }

  /**
   * Enters edit mode if not already in edit mode. If in edit mode, prompts the user to save changes first.
   */
  edit(): void {
    if (this.salesManagementService.editMode) {
      this.salesManagementService.saveChangesFirst();
      return;
    }
    this.openEditMode();
  }

  /**
   * Saves changes made in the sale card. Updates the edit mode status accordingly.
   */
  save(): void {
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
            this.Sale.save().subscribe({
              next: res => {
                this.editMode = this.salesManagementService.editMode = this.Sale.editMode = false;
              },
            });
          } else {
            this.sale.salesManagementService.showConfirmationAfterSave = true;
          }
        });
    } else
      this.Sale.save().subscribe({
        next: res => {
          this.editMode = this.salesManagementService.editMode = this.Sale.editMode = false;
        },
      });
  }

  /**
   * Cancels edits made in the sale card. Updates the edit mode status accordingly.
   * If in 'select' mode, resets the saleComponent's status.
   */
  cancel(): void {
    this.cancelEditMode();
    if (this.mode == 'select') {
      if (!this.salesManagementService.showConfirmationAfterSave) {
        this.sale.status.setValue(this.sale.saleFormGroup.value.status);
      }
      if (this.salesManagementService.showConfirmationAfterSave) {
        this.sale.status.setValue(this.sale.saleFormGroup.value.status);
        this.sale.salesManagementService.showConfirmationAfterSave = false;
      }
    }
  }

  /**
   * Enters edit mode. Updates the edit mode status accordingly.
   */
  openEditMode(): void {
    this.salesManagementService.editMode = this.editMode = this.Sale.editMode = true;
  }

  /**
   * Cancels edits made in the sale card. Updates the edit mode status accordingly.
   */
  cancelEditMode(): void {
    this.Sale.cancel();
    this.editMode = this.salesManagementService.editMode = false;
  }

  /**
   * Resets the global edit mode status when the component is destroyed.
   */
  ngOnDestroy(): void {
    this.salesManagementService.editMode = false;
  }
}
