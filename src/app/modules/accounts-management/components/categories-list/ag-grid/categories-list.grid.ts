import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ColDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AccountsService } from '../../../services/accounts.service';
import { CategoriesCell } from '../../accounts-list/ag-grid/cell-renderers/category.cell';
import { CategoryActionCell } from './cell-renderers/category-actions-cell';
import { ColorCell } from 'src/app/shared/components/color-cell/color-cell.component';
/**
 * Angular component for managing categories grid.
 * This component extends the AgGridComponent and provides functionality
 * for initializing and interacting with the ag-Grid for displaying categories.
 */
@Component({
  selector: '',
  template: '',
  styles: [''],
})
export class CategoriesGridComponent extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.accountsManagement + '.' + availableRoutes.categoriesList;
  columnDefs: ColDef[];

  constructor(
    public transChild: TranslateService,
    public accountsService: AccountsService,
    public dialog: DialogService
  ) {
    super(transChild);
    this.columnDefs = [
      {
        field: 'color',
        cellRenderer: ColorCell,
        width: 50,
      },
      {
        headerName: 'name',
        field: 'name',
        flex: 0.3,
      },
      {
        headerName: 'linked-accounts',
        field: 'linkedAccounts',
        cellRenderer: CategoriesCell,
        flex: 0.7,
      },
      {
        headerName: '',
        field: 'emptyFieldSpacing',
        flex: 0.7,
      },
      {
        field: 'action',
        cellRenderer: CategoryActionCell,
        width: 120,
        pinned: 'right',
      },
    ];
    this.gridOptions = {
      rowSelection: 'single',
      ...this.defaultGridOptions,
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }

  /**
   * Sets the Categories for the ag-Grid.
   * @param {any[]} data - The data to be set as Categories.
   */
  setRowData(data: any[]) {
    this.gridOptions.api?.setRowData(data);
  }
}
