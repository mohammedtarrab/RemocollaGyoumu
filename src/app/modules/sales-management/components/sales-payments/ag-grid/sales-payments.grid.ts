import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { SalesManagementService } from '../../../services/sales-management.service';
import { SalesStatusCell } from '../../../shared/cell-renderers/status-cell';
import { SalePaymentsHeaderCell } from '../../../shared/cell-renderers/sale-payments-cell';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { AmountCellComponent } from 'src/app/shared/components/amount-cell/amount-cell.component';
/** Grid component for payments-list-grid to set grid config and handle columns of table. */

@Component({
  selector: 'payments-list-grid',
  template: ``,
  styleUrls: [],
})
export class SalesPaymentsGridComponent extends AgGridComponent {
  public columnDefs: (ColDef | ColGroupDef)[];

  public listOfInputs = {
    status: {
      name: 'payment-status',
      type: 'enum',
      control: 'status',
      data: [
        { value: 1, key: 'unpaid' },
        { value: 2, key: 'paid' },
      ],
      translate: true,
    },
    saleName: { name: 'sale-name', type: 'input', control: 'name' },
    date: { name: 'date-range', type: 'date_picker_range', control: 'datePickerRange' },
  };
  public accessTranslation = availableRoutes.salesManagement + '.' + availableRoutes.salesPayments;
  constructor(
    public translateChild: TranslateService,
    public router: Router,
    public route: ActivatedRoute,
    public dialogService: DialogService,
    public salesManagementService: SalesManagementService
  ) {
    super(translateChild);
    this.columnDefs = [
      {
        field: 'number',
        headerName: 'number',
        flex: 0.5,
      },
      {
        field: 'id',
        headerName: 'id',
        flex: 0.5,
      },
      {
        field: 'saleName',
        headerName: 'sale-name',
        flex: 1,
      },
      {
        field: 'amount',
        headerName: 'amount',
        cellRenderer: AmountCellComponent,
        flex: 1,
      },
      {
        field: 'paymentDate',
        headerName: 'payment-date',
        cellRenderer: DateTranslateCell,
        flex: 1,
        cellRendererParams: { withoutDay: true },
      },
      {
        field: 'status',
        headerName: 'payment-status',
        flex: 1,
        cellRenderer: SalesStatusCell,
      },
      {
        field: 'actions',
        headerComponent: SalePaymentsHeaderCell,
      },
    ];
    this.gridOptions = {
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      rowHeight: 60,
      rowData: [],
      rowSelection: 'single',
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }
  setRowData(data) {
    this.gridOptions.api?.setRowData(data);
  }
}
