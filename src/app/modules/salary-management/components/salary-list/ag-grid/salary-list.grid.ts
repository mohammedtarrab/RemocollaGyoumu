import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { SalaryReport } from '../../../interfaces/salary-report.interface';
import { SalaryEditCell } from './cellRenderer/edit-icon.component';
import { SalaryMenuHeaderCell } from './cellRenderer/salary-menu-header';
import { AmountCellComponent } from 'src/app/shared/components/amount-cell/amount-cell.component';
/**
 * Base class for managing and configuration the `Salary Grid` using Ag-Grid.
 */
@Component({
  selector: 'm8-salary-grid',
  template: ``,
  styleUrls: [],
})
export class SalaryGridComponent extends AgGridComponent {
  public columnDefs: ColDef[];
  public accessTranslation = availableRoutes.salaryManagement;
  /**
   * List of input filters for the salary grid.
   * @type {object}
   */
  public listOfInputs = {
    employee_name: { name: 'employee-name', type: 'input', control: 'employee_name' },
  };

  constructor(
    private translateChild: TranslateService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    super(translateChild);
    /**
     * Column definitions for the Ag-Grid.
     * @type {ColDef[]}
     */
    this.columnDefs = [
      {
        headerName: 'employee-no',
        field: 'employee.employeeNumber',
        flex: 1,
      },
      {
        headerName: 'employee-name',
        cellRenderer: params => {
          return `<div style="display:inherit">${
            params?.data?.employee?.nameFamilyKanji + ' ' + params?.data?.employee?.nameKanji
          }</div>`;
        },
        flex: 1,
      },
      {
        headerName: 'department',
        field: 'department.name',
        flex: 1,
      },
      {
        headerName: 'job-title',
        field: 'jobTitle.name',
        flex: 1,
      },

      {
        headerName: 'total-salary',
        field: 'total.totalSalary',
        flex: 1,
        cellRenderer: AmountCellComponent,
      },

      {
        field: 'action',
        pinned: 'right',
        headerComponent: SalaryMenuHeaderCell,
        cellRenderer: SalaryEditCell,
        width: 55,
        suppressMenu: true,
      },
    ];
    /**
     * Ag-Grid options.
     * @type {AgGridOptions}
     */
    this.gridOptions = {
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      rowHeight: 50,
      rowSelection: 'single',
      context: { translate: this.accessTranslation },
      onRowClicked: e => {
        const row = this.gridOptions.api.getSelectedRows()[0];
        this.router.navigate([`salary-details/${row.id}`], { relativeTo: this.route });
        if (e.api.getFocusedCell()?.column.getColId() !== 'action') {
          if (!e.data.felidBefore) {
            this.router.navigate([`salary-details/${e.data.id}/fill-in`], {
              relativeTo: this.route,
            });
          } else {
            this.router.navigate([`salary-details/${e.data.id}`], {
              relativeTo: this.route,
            });
          }
        }
      },
    };
  }
  /**
   * Sets the row data for the Ag-Grid.
   * @param {SalaryReport[]} data Array of salary report data.
   */
  setRowData(data: SalaryReport[]) {
    this.gridOptions.api?.setRowData(data);
  }
}
