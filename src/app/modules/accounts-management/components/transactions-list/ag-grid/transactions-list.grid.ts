import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AccountsService } from '../../../services/accounts.service';
import { CategoriesCell } from '../../accounts-list/ag-grid/cell-renderers/category.cell';
import { TransactionsActionCell } from './cell-renderers/action-cell';
import { FlagCell } from '../../../shared/cell-renderers/flag.cell';
import { FolderCell } from '../../../shared/cell-renderers/folder.cell';
import { ChatCell } from '../../../shared/cell-renderers/chat.cell';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { TransactionHeaderCell } from './cell-renderers/transaction-header.cell';
/**
 * Angular component for displaying a grid of transactions.
 * This component extends the AgGridComponent and set the main config
 * to extend TransactionsGridComponent later to view the main transactions list table.
 */
@Component({
  selector: '',
  template: '',
  styles: [''],
})
export class TransactionsGridComponent extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.accountsManagement + '.' + availableRoutes.accountsList;
  /**
   * Column definitions for the Ag-Grid.
   * @type {ColDef[]}
   */
  columnDefs: ColDef[];

  constructor(
    public transChild: TranslateService,
    private router: Router,
    private route: ActivatedRoute,
    public accountsService: AccountsService,
    public dialog: DialogService
  ) {
    super(transChild);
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
        headerName: 'categories',
        field: 'categories',
        cellRenderer: CategoriesCell,
      },
      {
        headerName: 'consumption-tax',
        field: 'consumptionTax',
        cellRenderer: params => {
          return `${params.value}%`;
        },
      },
      {
        headerName: 'current-balance',
        field: 'currentBalance',
      },
      {
        headerName: 'status',
        field: 'status',
        cellRenderer: FlagCell,
        width: 125,
      },
      {
        headerName: 'folder',
        field: 'folder',
        cellRenderer: FolderCell,
        width: 125,
      },
      {
        headerName: 'comments',
        field: 'comments',
        cellRenderer: ChatCell,
        width: 125,
      },
      {
        headerName: 'summary',
        field: 'summary',
      },
      {
        cellRenderer: TransactionsActionCell,
        pinned: 'right',
        width: 90,
        field: 'action',
        headerComponent: TransactionHeaderCell,
      },
    ];
    const notCLickedColumns = ['folder', 'comments', 'status', 'categories', 'action'];
    this.gridOptions = {
      rowSelection: 'single',
      ...this.defaultGridOptions,
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      /** When click on this [notCLickedColumns] do nothing */
      /** Status column for Tax Accountant role only */
      /** Folder column for Account Manager role only */
      onRowClicked: e => {
        if (
          (e.api.getFocusedCell()?.column.getColId() === 'status' && !this.accountsService.isTaxAccountant()) ||
          (e.api.getFocusedCell()?.column.getColId() === 'folder' && !this.accountsService.isAccountManager())
        )
          return;
        else if (notCLickedColumns.indexOf(e.api.getFocusedCell()?.column.getColId()) === -1) {
          this.router.navigate([availableRoutes.mainTransaction, e.data.id, availableRoutes.subTransactions], {
            relativeTo: this.route,
          });
        }
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }

  /**
   * Sets the row data for the Ag-Grid Transactions list.
   * @param {any[]} data - The data to be displayed in the grid.
   */
  setRowData(data: any[]) {
    /** Store the gridOptions api in a service to do some actions on it later when needed. */
    this.accountsService.gridApi = this.gridOptions.api;
    this.gridOptions.api?.setRowData(data);
  }
}
