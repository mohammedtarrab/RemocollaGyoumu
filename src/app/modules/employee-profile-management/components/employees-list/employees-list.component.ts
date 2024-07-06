import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, GridReadyEvent } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { EpmDateCell } from '../../shared/cellRenderer/date.component';
import { HeaderCell } from '../../shared/cellRenderer/header.component';
import { EmployeeNumberCell } from '../../shared/cellRenderer/number.component';
import { userCell } from '../../shared/cellRenderer/user.component';
import { EmployeeManagementService } from '../../shared/services/employee-profile.service';
import { ProfileHeaderCell } from './cellRenderer/employee-header.cell';
import { StateCellAction } from './cellRenderer/employee-state.cell';
import { EmploymentTypeCell } from './cellRenderer/employment_type.component';
import { EmpGenderCell } from './cellRenderer/gender.cell';
import { EmpBloodCell } from './cellRenderer/blood-group.cell';
/**
 * Component responsible for viewing the employees list details like: (Name, gender, blood group) with filters.
 */
@Component({
  selector: 'epm-employees-list',
  templateUrl: './employees-list.component.html',
  styleUrls: ['./employees-list.component.scss'],
})
export class EmployeesListComponent extends AgGridComponent implements OnInit, GridList {
  public accessTranslation = availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeList;
  /** Table list column */
  public columnDefs: ColDef[];
  /** Set the filters */
  public listOfInputs = {
    employee_name: { name: 'employee-name', type: 'input', control: 'employee_name' },
    gender: {
      name: 'gender',
      type: 'enum',
      control: 'gender',
      data: [
        { value: 2, key: 'male' },
        { value: 1, key: 'female' },
      ],
      translate: true,
    },
    department_id: {
      name: 'department',
      type: 'selector',
      control: 'department_id',
      withId: true,
      multiple: true,
      callApiFunction: () => this.getDepartments(),
    },
    job_title_id: {
      name: 'job-title',
      type: 'selector',
      control: 'job_title_id',
      withId: true,
      multiple: true,
      callApiFunction: () => this.getJobTitles(),
    },
    employment_type: {
      name: 'employment-type',
      type: 'enum',
      control: 'employment_type',
      data: [
        { value: 1, key: 'full-time' },
        // { value: 2, key: 'part-time' },
        { value: 3, key: 'director-manager' },
      ],
      translate: true,
    },

    employee_state: {
      name: 'employee-state',
      control: 'employee_state',
      type: 'enum',
      multiple: true,
      data: [
        {
          value: 1,
          key: 'employed',
        },
        { value: 3, key: 'resigned' },
        { value: 2, key: 'on-leave' },
      ],
      translate: true,
    },
    office: { name: 'office', type: 'input', control: 'office' },
    blood_group: {
      name: 'blood-group',
      control: 'blood_group',
      type: 'enum',
      multiple: true,
      data: Object.keys(this.employeeService.bloodGroups).map(key => ({
        value: +key,
        key: this.employeeService.bloodGroups[key],
      })),
    },
    rh_factor: {
      name: 'rh-factor',
      control: 'rh_factor',
      type: 'list',
      data: Object.keys(this.employeeService.rhesusFactor).map(key => ({
        value: +key,
        key: this.employeeService.rhesusFactor[key],
      })),
    },
  };

  constructor(
    public translateChild: TranslateService,
    private router: Router,
    private route: ActivatedRoute,
    public employeeService: EmployeeManagementService
  ) {
    super(translateChild);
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
        field: 'nameKanji',
      },
      {
        headerName: 'gender',
        field: 'personalDetail.gender',
        cellRenderer: EmpGenderCell,
      },
      {
        headerName: 'blood-group',
        headerComponent: HeaderCell,
        cellRenderer: EmpBloodCell,
        field: 'personalDetail',
        sortable: true,
      },
      {
        headerName: 'department',
        field: 'department.name',

        cellClass: 'group-cell',
      },
      {
        headerName: 'job-title',
        field: 'job_title.name',
      },
      {
        headerName: 'employee-state',
        field: 'employeeState',
        cellRenderer: StateCellAction,
      },
      {
        headerName: 'office',
        field: 'personalDetail.office',
      },
      {
        headerName: 'join-date',
        headerComponent: HeaderCell,
        cellRenderer: EpmDateCell,
        field: 'personalDetail.joining_date',
      },
      {
        headerName: 'year-service',
        headerComponent: HeaderCell,
        field: 'personalDetail.years_of_service',
      },
      {
        headerName: 'employment-type',
        field: 'employment_type',
        cellRenderer: EmploymentTypeCell,
        width: 250,
      },
      {
        headerName: '',
        pinned: 'right',
        field: 'action',
        width: 70,
        headerComponent: ProfileHeaderCell,
      },
    ];
    this.gridOptions = {
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
        cellRenderer: params => {
          if (!params.value && typeof params.value !== 'number') return '';
          return `<div style="display:inherit">${params.value}</div>`;
        },
      },
      columnDefs: this.columnDefs,
      rowHeight: 50,
      rowSelection: 'single',
      context: { translate: this.accessTranslation },
      onRowClicked: e => {
        /** When click on row then you will navigate to the emploeyee details */
        this.router.navigate([`../${availableRoutes.employeeDetails}`, e.data.id], {
          relativeTo: this.route,
        });
      },
    };
  }
  /** Handles Pagination */
  updatePage(page) {
    this.catchPagination(page);
    this.fillData();
  }

  /** Handles Filter */
  updateFilter(e) {
    this.catchFilterData(e?.formValue);
    this.fillData();
  }

  /** Opens filter panel */
  openFilter(drawer) {
    drawer.toggle();
  }

  /** Fills the data of the employees table */
  gridReady(params: GridReadyEvent) {
    this.gridOptions.api.refreshHeader();
    this.fillData();
  }

  /** Fetches the employss list data list */
  fillData() {
    return this.employeeService
      .getEmployeeList(this.paginationConfig.current_page, this.paginationConfig.filter)
      .subscribe((res: any) => {
        this.gridOptions?.api?.setRowData(res.employee);
        if (res.meta) this.paginationConfig.last_page = res.meta.last_page;
      });
  }
}
