import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AccountsService } from '../../../services/accounts.service';
import { ChatCell } from '../../../shared/cell-renderers/chat.cell';
import { FlagCell } from '../../../shared/cell-renderers/flag.cell';
import { FolderCell } from '../../../shared/cell-renderers/folder.cell';
import { SubTransactionsActionCell } from './cell-renderers/action-cell';
import { SubTransactionHeaderCell } from './cell-renderers/sub-transaction-header.cell';
/**
 * Angular component for displaying and managing sub-transactions table.
 * This component extends the AgGridComponent and provides additional functionality
 * for handling sub-transactions related operations.
 */
@Component({
  selector: '',
  template: '',
  styles: [''],
})
export class SubTransactionsGridComponent extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.accountsManagement + '.' + availableRoutes.accountsList;
  /**
   * Column definitions for the sub-transactions grid.
   * @type {ColDef[]}
   */
  columnDefs: ColDef[];

  constructor(
    public transChild: TranslateService,
    public router: Router,
    public route: ActivatedRoute,
    public accountsService: AccountsService,
    public dialog: DialogService,
    public location: Location
  ) {
    super(transChild);
    // Define column definitions for the sub-transactions table list
    this.columnDefs = [
      {
        headerName: 'amount',
        field: 'amount',
        width: 150,
      },
      {
        headerName: 'consumption-tax',
        field: 'consumptionTax',
        width: 150,
        cellRenderer: params => {
          return `${params.value}%`;
        },
      },
      {
        headerName: 'category',
        field: 'categories',
        cellRenderer: params => {
          return `${params.value[0].name}`;
        },
      },
      {
        headerName: 'date',
        field: 'date',
        cellRenderer: DateTranslateCell,
      },
      {
        headerName: 'summary',
        field: 'summary',
      },
      {
        headerName: 'status',
        field: 'status',
        cellRenderer: FlagCell,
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
        flex: 1,
      },
      {
        cellRenderer: SubTransactionsActionCell,
        pinned: 'right',
        width: 110,
        field: 'action',
        headerComponent: SubTransactionHeaderCell,
      },
    ];
    // Configure ag-Grid options
    this.gridOptions = {
      rowSelection: 'single',
      ...this.defaultGridOptions,
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
      onRowClicked: e => {
        if (e.api.getFocusedCell()?.column.getColId() === 'status' && !this.accountsService.isTaxAccountant()) return;
      },
    };
  }

  override ngOnInit(): void {
    super.ngOnInit();
    // Subscribe to subMeta changes and update paginationConfig for the Sub-transactions table list
    this.accountsService.subMeta.subscribe(meta => {
      if (meta) {
        this.paginationConfig = { ...this.paginationConfig, ...meta };
      }
    });
  }

  /**
   * Sets the row data for the sub-transactions grid.
   * @param {any[]} data - The data to set for the grid rows.
   */
  setRowData(data: any[]) {
    this.gridOptions.api?.setRowData(data);
  }
}
