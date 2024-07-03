import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ColDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CategoriesCell } from 'src/app/modules/accounts-management/components/accounts-list/ag-grid/cell-renderers/category.cell';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
/**
 * Transaction grid for managing and set table transactions records config.
 */
@Component({
  selector: '',
  template: '',
  styleUrls: [],
})
export class TransactionsRecordGridComponent extends AgGridComponent {
  public accessTranslation = availableRoutes.accountingMaterial + '.' + availableRoutes.foldersList;
  columnDefs: ColDef[];

  constructor(translateChild: TranslateService) {
    super(translateChild);
    this.columnDefs = [
      {
        headerName: 'date',
        field: 'date',
        cellRenderer: DateTranslateCell,
      },
      {
        headerName: 'income',
        field: 'amount',
        cellRenderer: params => {
          const isPayments = params.data.isPayments;
          return `${!isPayments ? +params.data.amount : '___'}`;
        },
      },
      {
        headerName: 'payments',
        field: 'amount',
        cellRenderer: params => {
          const isPayments = params.data.isPayments;
          return `${isPayments ? +params.data.amount : '___'}`;
        },
      },
      {
        headerName: 'consumption-tax',
        field: 'consumptionTax',
        cellRenderer: params => {
          return `${params.value}%`;
        },
      },
      {
        headerName: 'categories',
        field: 'categories',
        cellRenderer: CategoriesCell,
      },
      {
        headerName: 'current-balance',
        field: 'currentBalance',
      },
      {
        headerName: 'summary',
        field: 'summary',
        flex: 1,
      },
    ];
    this.gridOptions = {
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      rowHeight: 50,
      rowSelection: 'single',
      context: { translate: this.accessTranslation },
      onRowClicked: e => {},
    };
  }
  setRowData(data) {
    this.gridOptions.api?.setRowData(data);
  }
}
