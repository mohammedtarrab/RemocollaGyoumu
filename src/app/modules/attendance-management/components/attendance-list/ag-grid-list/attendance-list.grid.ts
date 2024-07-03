import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { AttendanceMenuHeaderCell } from './cellRenderer/attendance-menu-header';
/**
 * Component representing the attendance grid list.
 */
@Component({
  selector: '',
  template: ``,
  styleUrls: [],
})
export class AttendanceGridComponent extends AgGridComponent {
  public accessTranslation = availableRoutes.attendanceManagement + '.' + availableRoutes.attendanceList;
  public columnDefs: ColDef[];
  public listOfInputs = {
    employee_number: { name: 'employee-number', type: 'input', control: 'employeeNumber' },
    employee_name: { name: 'employee-name', type: 'input', control: 'employeeName' },
  };

  constructor(
    private translateChild: TranslateService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    super(translateChild);
    this.columnDefs = [
      {
        field: 'employee.employeeNumber',
        headerName: 'employee-number',
        width: 200,
      },
      {
        headerName: 'employee-name',
        cellRenderer: params => {
          return `${params.data.employee.nameFamilyKanji} ${params.data.employee.nameKanji}`;
        },
      },
      {
        field: 'workInstruction.startsAt',
        headerName: 'start-instructions',
      },
      {
        field: 'actualArrival',
        headerName: 'actual-arrival',
      },
      {
        field: 'editArrival',
        headerName: 'edit-arrival',
      },
      {
        field: 'workInstruction.endsAt',
        headerName: 'end-instructions',
      },
      {
        field: 'actualDeparture',
        headerName: 'actual-departure',
      },
      {
        field: 'editDeparture',
        headerName: 'edit-departure',
      },
      {
        field: 'action',
        headerComponent: AttendanceMenuHeaderCell,
        width: 60,
        suppressMenu: true,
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

  /**
   * Fill grid table rows
   * @param data Rows to fill
   */
  setRowData(data: any[]) {
    this.gridOptions.api?.setRowData(data);
  }
}
