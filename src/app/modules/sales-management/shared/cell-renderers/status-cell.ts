import { Component, OnInit } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { SalesManagementService } from '../../services/sales-management.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { ChangePaymentStatusDialog } from '../dialogs/change-payment-status/change-payment-status.dialog';
import { FormControl } from '@angular/forms';
/**
 * Angular component for rendering a cell with sales payment status and providing actions.
 */
@Component({
  selector: 'app-sales-actions-cell',
  template: `
    <mat-button-toggle-group
      name="fontStyle"
      aria-label="date format"
      (change)="statusChange($event)"
      [formControl]="statusFormControl">
      <mat-button-toggle [value]="1">{{ accessTranslation + '.unpaid' | translate }}</mat-button-toggle>
      <mat-button-toggle [value]="2">{{ accessTranslation + '.paid' | translate }}</mat-button-toggle>
    </mat-button-toggle-group>
  `,
  styles: [
    `
      :host {
        ::ng-deep {
          .mat-button-toggle-checked {
            background-color: var(--primaryColor);
            color: var(--white);
          }
        }
      }
    `,
  ],
})
export class SalesStatusCell implements ICellRendererAngularComp {
  id: number;
  params;
  accessTranslation: string = availableRoutes.salesManagement + '.' + availableRoutes.salesPayments;
  statusFormControl: FormControl<number>;

  constructor(
    private salesManagementService: SalesManagementService,
    private dialog: DialogService
  ) {}

  agInit(params: ICellRendererParams<any, any>): void {
    this.params = params;
    this.statusFormControl = new FormControl<number>(params.value);
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    this.id = params.data.id;
    return true;
  }

  /**
   * Handles the change of payment status and opens a dialog for confirmation.
   * @param {*} status Event containing the selected status value.
   */
  statusChange(status) {
    status.value === 1 ? this.statusFormControl.setValue(2) : this.statusFormControl.setValue(1);
    this.dialog
      .openDialog(ChangePaymentStatusDialog, {
        width: '400px',
        height: '250px',
        data: {
          accessTranslation: this.accessTranslation,
        },
      })
      .subscribe(res => {
        if (res) {
          this.salesManagementService.changePaymentStatus(this.params.data.id, status.value).subscribe(res => {
            this.statusFormControl.setValue(status.value);
          });
        }
      });
  }
}
