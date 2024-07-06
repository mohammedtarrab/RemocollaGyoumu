import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { GenerateContractCell } from './cellRenderer/generate-cell.component';
import { UncontractedHeaderCell } from './cellRenderer/list-header';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { UserNameCell } from 'src/app/shared/components/ag-grid/cellRenderer/user-name.component';
/**
 * Custom ag-Grid component for displaying the Uncontracted list in the employee contract management module.
 * Extends the AgGridComponent class.
 */
@Component({
  selector: 'm3-uncontracted-grid',
  template: ``,
  styleUrls: [],
})
export class UnContractedGridComponent extends AgGridComponent {
  public columnDefs: ColDef[];
  /**
   * Flag indicating whether the displayed data is for the previous year.
   * @type {boolean}
   */
  public isOld: boolean = false;
  /** Set filter attributes */
  public listOfInputs = {
    employee_number: { name: 'employee-number', type: 'input', control: 'employee_number' },
    employee_name: { name: 'employee-name', type: 'input', control: 'employee_name' },
    joining_date: { name: 'joining-date', type: 'date_picker_range', control: 'datePickerRange' },
  };

  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.unContractedList;
  constructor(translateChild: TranslateService, route: ActivatedRoute, router: Router) {
    super(translateChild);
    // Set the columns definitions
    this.columnDefs = [
      {
        headerName: 'employee-number',
        field: 'employeeNumber',
        flex: 1,
      },
      {
        headerName: 'employee-name',
        cellRenderer: UserNameCell,
        flex: 1,
      },
      {
        headerName: 'email',
        field: 'email',
        flex: 1,
      },

      {
        headerName: 'joining-date',
        field: 'joiningDate',
        cellRenderer: DateTranslateCell,
        flex: 1,
      },

      {
        field: 'action',
        pinned: 'right',
        headerComponent: UncontractedHeaderCell,
        cellRenderer: GenerateContractCell,
        width: 60,
        suppressMenu: true,
      },
    ];
    // Set the table options.
    this.gridOptions = {
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      rowHeight: 50,
      rowSelection: 'single',
      context: { translate: this.accessTranslation, parent: this },
    };
  }

  /**
   * Sets the row data for the ag-Grid of Uncontracted list.
   * @param {any[]} data - The data to be displayed in the grid.
   */
  setRowData(data: any[]) {
    this.gridOptions.api?.setRowData(data);
  }
}
