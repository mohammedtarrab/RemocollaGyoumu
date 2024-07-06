import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { NameJapanCellComponent } from 'src/app/shared/components/ag-grid/cellRenderer/name-japan-cell.component';

@Component({
  template: '',
})
export class AgentsListGrid extends AgGridComponent {
  accessTranslation = availableRoutes.customersManagement + '.' + availableRoutes.customersList;
  noRowsTemplate: any;
  override showPaginate = false;

  private columnDefs: (ColDef | ColGroupDef)[] = [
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
      // field: 'name',
      headerName: 'name',
      flex: 1,
      cellRenderer: NameJapanCellComponent,
    },
    {
      field: 'saleName',
      headerName: 'sale-name',
      flex: 1,
    },
    {
      field: 'role',
      headerName: 'role',
      flex: 1,
    },
    {
      field: 'phoneNumber',
      headerName: 'phone-number',
      flex: 1,
    },
    {
      field: 'email',
      headerName: 'email',
      flex: 1,
    },
    {
      field: 'comment',
      headerName: 'comments',
      flex: 1,
    },
  ];
  constructor(public transChild: TranslateService) {
    super(transChild);
    this.gridOptions = {
      ...this.defaultGridOptions,
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }
}
