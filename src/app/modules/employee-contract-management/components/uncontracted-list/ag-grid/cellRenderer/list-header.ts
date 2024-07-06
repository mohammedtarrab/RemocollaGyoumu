import { Component, ElementRef, ViewChild } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { RangeDatePipe } from 'src/app/shared/pipes/date-range.pipe';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { GenerateContractsDialogComponent } from 'src/app/modules/employee-contract-management/dialogs/generate-contracts/generate-contracts-dialog.component';
import { UnContractedListService } from 'src/app/modules/employee-contract-management/services/uncontracted-list.service';
/**
 * Custom header cell renderer for the ag-Grid in the Uncontracted list section of the employee contract management module.
 * This component implements the `IHeaderAngularComp` interface from ag-Grid.
 */
export interface ICustomHeaderParams {
  menuIcon: string;
}

@Component({
  selector: 'm3-uncontracted-header',
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu" (click)="calcAll()">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu" style="width:max-content !important">
        <button
          mat-menu-item
          (click)="generateContracts()"
          [disabled]="componentParent.isOld"
          [matTooltip]="componentParent?.isOld ? ('employee-contract-management.previous-year' | translate) : ''">
          <mat-icon svgIcon="generate_contract"></mat-icon>
          <span>{{
            isAll
              ? (accessTranslation + '.generate-contracts' | translate)
              : (accessTranslation + '.generate-contracts-filtered' | translate)
          }}</span>
        </button>
        <button mat-menu-item (click)="exportUnContractedList()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-file-excel' | translate }}</span>
        </button>
      </mat-menu>
    </div>
  `,
  providers: [RangeDatePipe],
})
export class UncontractedHeaderCell implements IHeaderAngularComp {
  rowData = [];

  public componentParent;
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.unContractedList;
  public params;
  public cell?: ICellRendererParams;
  public isAll: boolean = true;

  constructor(
    private unContractService: UnContractedListService,
    private dialogService: DialogService
  ) {}

  agInit(params: IHeaderParams & ICustomHeaderParams): void {
    this.params = params;
    this.componentParent = this.params.context.parent;
  }

  refresh(params: IHeaderParams) {
    return false;
  }

  /**
   * Opens a dialog to generate contracts when the "Generate Contracts" button is clicked.
   */
  generateContracts() {
    this.dialogService
      .openDialog(GenerateContractsDialogComponent, {
        data: {
          year: this.componentParent.paginationConfig.year,
          all: this.isAll,
          filterData: this.componentParent.paginationConfig.filter,
        },
        size: 's',
      })
      .subscribe(res => {
        if (res) {
          this.componentParent.setRowData([]);
          this.componentParent.paginationConfig = { ...this.componentParent.paginationConfig, last_page: 1 };
        }
      });
  }

  /**
   * Exports the Uncontracted list when the "Export" button is clicked.
   */
  exportUnContractedList() {
    this.unContractService.exportUnContractedList(
      this.componentParent.paginationConfig.year,
      this.componentParent.paginationConfig.filter,
      this.componentParent.currentDate
    );
  }

  /**
   * Checks whether the operation is applied to all records based on the filter values.
   */
  calcAll() {
    if (
      this.componentParent.paginationConfig.filter !== null &&
      this.componentParent.paginationConfig.filter !== undefined
    ) {
      let values = Object.values(this.componentParent.paginationConfig.filter) || [];
      let count = 0;
      values?.forEach(v => {
        if (v === null) count++;
        else if (typeof v === 'object') {
          if (!v['start']) count++;
        }
      });
      this.isAll = count === values.length;
    } else {
      this.isAll = true;
    }
  }
}
