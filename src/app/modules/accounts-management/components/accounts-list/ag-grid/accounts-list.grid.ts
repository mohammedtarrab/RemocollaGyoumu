import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AccountsService } from '../../../services/accounts.service';
import { AccountsHeaderCell } from './cell-renderers/accounts-header.cell';
import { AccountActionCell } from './cell-renderers/action-cell';
import { CategoriesCell } from './cell-renderers/category.cell';
/**
 * Ag-Grid component for setting the confiuaration for the Accounts list.
 */
@Component({
  selector: '',
  template: '',
  styles: [''],
})
export class AccountsGridComponent extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.accountsManagement + '.' + availableRoutes.accountsList;
  /**
   * Column definitions for Ag-Grid.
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
    // Define column definitions for Ag-Grid
    this.columnDefs = [
      {
        headerName: 'bank-name',
        field: 'bankName',
      },
      {
        headerName: 'branch-name',
        field: 'branchName',
      },
      {
        headerName: 'account-name',
        field: 'accountName',
      },
      {
        headerName: 'account-type',
        field: 'accountType',
        cellRenderer: params => {
          const data = params.data.accountType;
          return `${data.type}`;
        },
      },
      {
        headerName: 'account-number',
        field: 'accountNumber',
      },

      {
        headerName: 'use',
        field: 'use',
      },
      {
        headerName: 'categories',
        field: 'categories',
        cellRenderer: CategoriesCell,
        width: 300,
      },
      {
        headerName: 'person-in-charge',
        field: 'personInCharge',
        cellRenderer: params => {
          const data = params.data.personInCharge;
          return `${data.nameFamilyKanji + ' ' + data.nameKanji}`;
        },
      },
      {
        field: 'action',
        cellRenderer: AccountActionCell,
        headerComponent: AccountsHeaderCell,
        width: 60,
        pinned: 'right',
      },
    ];
    // Define Ag-Grid options
    this.gridOptions = {
      rowSelection: 'single',
      tooltipShowDelay: 0,
      tooltipMouseTrack: true,
      ...this.defaultGridOptions,
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      // When click on row  you will navigate to Account details page.
      onRowClicked: e => {
        if (
          e.api.getFocusedCell()?.column.getColId() !== 'categories' &&
          e.api.getFocusedCell()?.column.getColId() !== 'action'
        )
          this.router.navigate([availableRoutes.accountDetails, e.data.id], { relativeTo: this.route });
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }

  /**
   * Sets the row data for Ag-Grid.
   * @param {any[]} data - The Accounts to set.
   */
  setRowData(data: any[]) {
    this.gridOptions.api?.setRowData(data);
  }
}
