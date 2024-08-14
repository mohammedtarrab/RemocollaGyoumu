import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ColDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DurationCellComponent } from 'src/app/modules/project-management/shared/cell-renderer/duration.component';
import { TotalCell } from 'src/app/modules/project-management/shared/cell-renderer/total-cell';
import { DateCell } from 'src/app/modules/users-management/shared/cellRenderer/date-cell.component';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';

@Component({
  selector: 'm8-salary-grid',
  template: ``,
  styleUrls: [],
})
export class TaskDetailsGridComponent extends AgGridComponent {
  public columnDefs: ColDef[];
  public listOfInputs = {
    name: { name: 'name', type: 'input', control: 'name' },
    date: { name: 'date-range', type: 'date_picker_range', control: 'datePickerRange' },
  };
  override showPaginate = false;
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsDashboard;
  constructor(private trans: TranslateService) {
    super(trans);
    this.columnDefs = [
      {
        headerName: 'name',
        field: 'title',
        cellRenderer: TotalCell,
        flex: 1,
      },
      {
        headerName: 'duration',
        field: 'actual',
        cellRenderer: DurationCellComponent,
        flex: 1,
      },
      {
        headerName: 'date',
        field: 'date',
        cellRenderer: DateCell,
        flex: 1,
      },
      {
        headerName: 'link',
        field: 'entryLink',
        flex: 2,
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
