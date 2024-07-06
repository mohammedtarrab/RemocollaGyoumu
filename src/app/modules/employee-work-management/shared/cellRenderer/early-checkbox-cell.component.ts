import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { TranslateService } from '@ngx-translate/core';
import { SignatureService } from 'src/app/modules/employee-work-management/services/signature.service';
import { finalize } from 'rxjs';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthenticationService } from 'src/app/core/services/authentication.service';

/**
 * Ag-Grid cell renderer for displaying and justifying Early Leave checkbox.
 * @implements {ICellRendererAngularComp}
 */
@Component({
  template: `
    <!-- Display Early Leave and justification checkbox -->
    <div class="d-flex align-center" *ngIf="!cell.context.componentParent?.approved()">
      <span
        [style.backgroundColor]="
          cell.node.rowPinned || cell.value === '-' || cell.value === null || cell.value === '00:00'
            ? ''
            : cell.data.justified_early_leave
              ? '#86ff74'
              : '#ff8080'
        ">
        {{ cell.value }}
      </span>
      <ng-container *ngIf="handle()">
        <mat-checkbox
          [matTooltip]="accessTranslation + (CheckboxCellValue ? '.unjustify' : '.justify') | translate"
          [matTooltipShowDelay]="500"
          class="justified-checkbox"
          color="primary"
          [(ngModel)]="CheckboxCellValue"
          (click)="toggleStatus(); $event.stopPropagation()"></mat-checkbox>
      </ng-container>
      <div class="justified-checkbox" *ngIf="loading && auth.checkPermission('m4_confirm_month_report')">
        <mat-spinner [diameter]="20"></mat-spinner>
      </div>
    </div>
    <!-- Display Early Leave value without checkbox when approved -->
    <span
      [style.backgroundColor]="
        cell.node.rowPinned || cell.value === '-' || cell.value === null || cell.value === '00:00'
          ? ''
          : cell.data.justified_early_leave
            ? '#86ff74'
            : '#ff8080'
      "
      *ngIf="cell.context.componentParent.approved()">
      {{ cell.value }}
    </span>
  `,
  styles: [
    `
      .justified-checkbox {
        width: 2rem;
        height: 3rem;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    `,
  ],
})
export class EarlyCheckboxCell implements ICellRendererAngularComp {
  /** The parameters of the Ag-Grid cell. */
  public cell?: ICellRendererParams;
  authEmployee: any;
  otherEmployee: any;
  viewStatus: boolean;
  /** The state of the justification checkbox. */
  protected CheckboxCellValue: boolean;

  /** Flag indicating whether justification is in progress. */
  protected loading = false;

  /** Translation key for tooltip access. */
  protected accessTranslation = availableRoutes.overtimeManagement + '.' + availableRoutes.overtimeList;
  is_employee: boolean;

  /**
   * Constructor of the EarlyCheckboxCell.
   * @param {TranslateService} translate - The translation service.
   * @param {SignatureService} signatureService - The service for signature-related operations.
   */
  constructor(
    public translate: TranslateService,
    private signatureService: SignatureService,
    public auth: AuthenticationService
  ) {}

  /**
   * Initializes the cell with the provided parameters.
   * @param {ICellRendererParams} params - The parameters of the Ag-Grid cell.
   */
  agInit(params: ICellRendererParams): void {
    this.cell = params;
    this.CheckboxCellValue = this.cell.data.justified_early_leave || false;
    this.authEmployee = this.auth.user.getValue();
  }

  /**
   * Refreshes the cell with the provided parameters.
   * @param {ICellRendererParams} params - The parameters of the Ag-Grid cell.
   * @returns {boolean} - Indicates if the refresh was successful.
   */
  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
  handle(): boolean {
    return (
      typeof this.cell?.data.id === 'number' &&
      this.cell.context.componentParent?.isSupervisor() &&
      !this.cell.context.componentParent?.approved() &&
      !this.cell.node.rowPinned &&
      !this.loading &&
      this.cell.value !== '00:00'
    );
  }
  /**
   * Toggles the justification status of Early Leave when the checkbox is clicked.
   */
  toggleStatus() {
    if (!this.cell.context.componentParent.isSupervisor()) return;
    this.loading = true;
    this.signatureService
      .justifyEarlyLeave(this.cell.data.id)
      .pipe(
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe(res => {
        this.cell.context.componentParent.gridData.total.early_leave = res?.early_leave;
        /** Update the statistics in the bottom of the report table */
        this.cell.api.setPinnedBottomRowData([
          { ...this.cell.context.componentParent.gridData.total, early_leave: res.early_leave },
        ]);
        this.CheckboxCellValue = this.cell.data.justified_early_leave = !this.CheckboxCellValue;
        /** This counter increased to know if the Supervisor make any justify to know if we need to
         *  update the statistics in approved / not apporoved / annula page after closing the month/week report dialog */
        ++this.cell.context.componentParent.justifyCounter;
      });
  }
}
