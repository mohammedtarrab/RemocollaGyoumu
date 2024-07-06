import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { DynamicTable } from '../../../interfaces/dynamic-table.interface';

import { TableEditCell } from './cellRenderer/edit-icon.component';

@Component({
  selector: 'm39-tables-grid',
  template: ``,
  styleUrls: [],
})
export class TablesGridComponent extends AgGridComponent {
  public columnDefs: ColDef[];

  public listOfInputs = {
    table_name: { name: 'name', type: 'input', control: 'name' },
    table_label: { name: 'label', type: 'input', control: 'label' },
  };

  public accessTranslation = availableRoutes.dynamicManagement + '.' + availableRoutes.dynamicTablesList;
  constructor(private translateChild: TranslateService, private route: ActivatedRoute, private router: Router) {
    super(translateChild);
    this.columnDefs = [
      {
        field: 'name',
        headerName: 'name',
        flex: 1,
      },
      {
        field: 'label',
        headerName: 'label',

        flex: 1,
      },
      {
        field: 'created_at',
        headerName: 'creation-date',
        flex: 1,
      },
      {
        field: 'description',
        headerName: 'description',
        flex: 1,
      },
      {
        //  field: 'action',

        cellRenderer: TableEditCell,
        pinned: 'right',
        width: 50,
        // suppressMenu: true,
      },
    ];
    this.gridOptions = {
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      rowHeight: 50,
      rowData: [],
      rowSelection: 'single',
      context: { translate: this.accessTranslation },
      onRowClicked: e => {
        const row = this.gridOptions.api.getSelectedRows()[0];

        if (e.api.getFocusedCell()?.column.getColId() !== 'action') {
          this.router.navigate([`${availableRoutes.dynamicTableDetails}/10`], {
            relativeTo: this.route,
          });
        }
      },
    };
  }
  setRowData(data: DynamicTable[]) {
    this.gridOptions.api?.setRowData(data);
  }
}
