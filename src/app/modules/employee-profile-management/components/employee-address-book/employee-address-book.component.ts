import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, GridReadyEvent } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { AddressCell } from '../../shared/cellRenderer/address.component';
import { HeaderCell } from '../../shared/cellRenderer/header.component';
import { EmployeeNumberCell } from '../../shared/cellRenderer/number.component';
import { userCell } from '../../shared/cellRenderer/user.component';
import { EmployeeManagementService } from '../../shared/services/employee-profile.service';
import { ProfileHeaderCell } from '../employees-list/cellRenderer/employee-header.cell';
/** Component for viewing Employee Contact details list with filters */

@Component({
  selector: 'app-employee-address-book',
  templateUrl: './employee-address-book.component.html',
  styleUrls: ['./employee-address-book.component.scss'],
})
export class EmployeeAddressBookComponent extends AgGridComponent implements OnInit, GridList {
  public accessTranslation = availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeAddressBook;
  /** Table columns defenition */
  columnDefs: ColDef[];
  /** Set filter */
  public listOfInputs = {
    employee_name: { name: 'employee-name', type: 'input', control: 'employee_name' },
    zip_code: { name: 'zip-code', type: 'input', control: 'zip_code' },
    email: { name: 'personal-email-address', type: 'input', control: 'personal_email_address' },
    emergency_contact: { name: 'emergency-contact', type: 'input', control: 'emergency_contact' },
    emergency_contact_relationship: {
      name: 'emergency-contact-relation',
      type: 'input',
      control: 'emergency_contact_relationship',
    },
  };
  constructor(
    private childTran: TranslateService,
    public employeeService: EmployeeManagementService,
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
        field: 'employee_name',
      },
      {
        headerName: 'current-address',
        field: 'personalDetail.addresses',
        cellRenderer: AddressCell,
        width: 350,
      },
      {
        headerName: 'personal-email-address',
        field: 'personalDetail.personal_email_address',
      },
      {
        headerName: 'personal-phone-number',

        field: 'personalDetail.personal_phone_number',
      },

      {
        headerName: 'emergency-contact',
        headerComponent: HeaderCell,
        field: 'personalDetail.emergency_contact',
      },
      {
        headerName: 'emergency-contact-relation',
        headerComponent: HeaderCell,
        field: 'personalDetail.emergency_contact_relationship',
        width: 400,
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
      rowHeight: 70,
      context: { translate: this.accessTranslation },
      /** When click on row then you will navigate to the employee details page */
      onRowClicked: e => {
        this.router.navigate(['../employee', e.data.id], {
          relativeTo: this.route,
        });
      },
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

  /** Fetches the employee contact list data from server */
  fillData() {
    return this.employeeService
      .getEmployeeContactList(this.paginationConfig.current_page, this.paginationConfig.filter)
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
    this.gridOptions.api.refreshHeader();
    this.fillData();
  }
}
