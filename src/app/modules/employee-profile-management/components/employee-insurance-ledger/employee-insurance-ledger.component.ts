import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, GridReadyEvent } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { EpmDateCell } from '../../shared/cellRenderer/date.component';
import { HeaderCell } from '../../shared/cellRenderer/header.component';
import { userCell } from '../../shared/cellRenderer/user.component';
import { EmployeeManagementService } from '../../shared/services/employee-profile.service';
import { ProfileHeaderCell } from '../employees-list/cellRenderer/employee-header.cell';
import { EmployeeNumberCell } from '../../shared/cellRenderer/number.component';
/** Component for viewing Employee insurance details list with filters */
@Component({
  selector: 'app-employee-insurance-ledger',
  templateUrl: './employee-insurance-ledger.component.html',
  styleUrls: ['./employee-insurance-ledger.component.scss'],
})
export class EmployeeInsuranceLedgerComponent extends AgGridComponent implements OnInit, GridList {
  public accessTranslation = availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeInsuranceLedger;
  /** Table columns defenition */
  columnDefs: ColDef[];
  /** Set filter */
  public listOfInputs = {
    employee_name: { name: 'employee-name', type: 'input', control: 'employee_name' },
  };
  constructor(
    private childTran: TranslateService,
    private employeeService: EmployeeManagementService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    super(childTran);
    this.columnDefs = [
      {
        headerName: 'employee-number',
        headerComponent: HeaderCell,
        cellRenderer: EmployeeNumberCell,
        field: 'employeeNumber',
        sortable: true,
      },
      {
        headerName: 'employee-name',
        headerComponent: HeaderCell,

        cellRenderer: userCell,
        field: 'name_kanji',
      },
      {
        headerName: 'health-insurance-date',
        field: 'insurance.health_insurance_public_welfare_enrollment_date',
        cellRenderer: EpmDateCell,
        width: 400,
      },
      {
        headerName: 'health-insurance-number',
        field: 'insurance',
        cellRenderer: params => {
          if (params.value?.company_no) return params.value?.company_no + '-' + params.value?.personal_no;
          else {
            return '';
          }
        },
      },
      {
        headerName: 'public-number',
        field: 'insurance',
        cellRenderer: params => {
          if (params.value?.public_welfare_number1)
            return params.value?.public_welfare_number1 + '-' + params.value?.public_welfare_number2;
          else {
            return '';
          }
        },
      },
      {
        headerName: 'employment-insurance-date',
        field: 'insurance.employment_insurance_enrollment_date',
        cellRenderer: EpmDateCell,
      },
      {
        headerName: 'employment-insurance-number',
        headerComponent: HeaderCell,
        field: 'insurance',
        cellRenderer: params => {
          if (params.value)
            return (
              (params.value?.employment_insurance_number1 || '') +
              '-' +
              (params.value?.employment_insurance_number2 || '') +
              '-' +
              (params.value?.employment_insurance_number3 || '')
            );
          else {
            return '';
          }
        },
      },
      {
        headerName: 'defined-contribution-date',
        headerComponent: HeaderCell,
        cellRenderer: EpmDateCell,
        field: 'insurance.defined_contribution_enrollment_date',
      },
      {
        headerName: 'defined-contribution-number',
        headerComponent: HeaderCell,
        field: 'insurance.defined_contribution_number',
        width: 350,
      },
      {
        headerName: '',
        headerComponent: ProfileHeaderCell,
        pinned: 'right',
        width: 70,
      },
    ];

    this.gridOptions = {
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
        cellRenderer: params => {
          if (params.value) return `<div style="display:inherit">${params.value}</div>`;
          else return '';
        },
      },
      columnDefs: this.columnDefs,
      /** When click on row then you will navigate to the employee details page */
      onRowClicked: e => {
        this.router.navigate([`../${availableRoutes.employeeDetails}`, e.data.id], {
          relativeTo: this.route,
        });
      },
      rowHeight: 70,
      context: { translate: this.accessTranslation },
    };
  }

  /** Handles the pagination */
  updatePage(page: number) {
    this.catchPagination(page);
    this.fillData();
  }

  /** Handles the filter */
  updateFilter(e) {
    this.catchFilterData(e.formValue);
    this.fillData();
  }

  /** Fetches the employee insurance list data from server */
  fillData() {
    return this.employeeService
      .getEmployeeInsuranceList(this.paginationConfig.current_page, this.paginationConfig.filter)
      .subscribe(res => {
        this.gridOptions?.api?.setRowData(res.employee);
        if (res.meta) this.paginationConfig.last_page = res.meta.last_page;
      });
  }

  /** Opens filter panel */
  openFilter(drawer) {
    drawer.open();
  }

  /** Fill data list when Ag-grid ready to view */
  gridReady(params: GridReadyEvent) {
    this.gridOptions?.api?.refreshHeader();
    this.fillData();
  }
}
