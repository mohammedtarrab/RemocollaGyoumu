import { Component, OnInit, ViewChild } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, GridReadyEvent, RowClickedEvent } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UserNameCell } from '../../../../shared/components/ag-grid/cellRenderer/user-name.component';
import { UserGroupsCell } from '../../shared/cellRenderer/user-groups.component';
import { UserListActionsComponent } from '../../shared/cellRenderer/user-list-actions.component';
import { ActivatedRoute, Router } from '@angular/router';
import { UserInfoDialogComponent } from '../../shared/dialogs/user-info/user-info-dialog.component';
import { RolesCell } from '../../shared/cellRenderer/roles.component';
import { HeaderCell } from '../../shared/cellRenderer/header.component';
import { StatusCell } from '../../shared/cellRenderer/status-cell.component';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { UsersManagementService } from '../../users-management.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { User } from '../../shared/interfaces/user.interface';
import { DateCell } from '../../shared/cellRenderer/date-cell.component';
import { GridList } from 'src/app/shared/interfaces/query.interface';
/**
 * This class is responsible for displaying users list.
 * It extends from AgGrid Class
 */
@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss'],
})
export class UsersListComponent extends AgGridComponent implements OnInit, GridList {
  @ViewChild('userInfoModal') userInfoModal;
  @ViewChild('drawer') drawer;

  private rowData: User[];
  public accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.usersList;
  public columnDefs: ColDef[];
  public noRowsTemplate: any;
  public listOfInputs = {
    employee_number: { name: 'employee-number', type: 'number', control: 'employee_number' },
    employee_name: { name: 'employee-name', type: 'input', control: 'employee_name' },
    roles: {
      name: 'roles',
      control: 'roles',
      data: [],
      withId: true,
      type: 'selector',
      translate: false,
      multiple: true,
      callApiFunction: () => this.usersManagementService.getAllRoles(true),
    },
    groups: {
      name: 'groups',
      control: 'groups',
      data: [],
      type: 'selector',
      withId: true,
      multiple: true,
      translate: false,
      callApiFunction: () => this.usersManagementService.getAllGroups(1, {}, true),
    },
    email: { name: 'email', type: 'input', control: 'email' },
    status: {
      name: 'status',
      type: 'enum',
      control: 'status',
      data: [
        { value: 1, key: 'active' },
        { value: 2, key: 'inactive' },
      ],
      translate: true,
    },
  };

  constructor(
    public translateChild: TranslateService,
    private router: Router,
    private route: ActivatedRoute,
    private dialog: DialogService,
    public usersManagementService: UsersManagementService
  ) {
    super(translateChild);
    this.noRowsTemplate;
    this.columnDefs = [
      {
        headerName: 'employee-number',
        headerComponent: HeaderCell,
        field: 'employeeNumber',
        flex: 1,
      },
      {
        headerName: 'employee-name',
        headerComponent: HeaderCell,
        field: 'name',
        flex: 1.25,
        cellRenderer: UserNameCell,
      },
      {
        headerName: 'roles',
        headerComponent: HeaderCell,
        field: 'roles',
        flex: 1.5,
        cellClass: 'role-cell',
        cellRenderer: RolesCell,
      },
      {
        headerName: 'groups',
        headerComponent: HeaderCell,
        field: 'groups',
        cellClass: 'group-cell',
        cellRenderer: UserGroupsCell,
        flex: 1.5,
      },
      {
        headerName: 'email',
        headerComponent: HeaderCell,
        field: 'email',
        flex: 1.25,
      },
      {
        headerName: 'registration-date',
        headerComponent: HeaderCell,
        field: 'registration_date',
        flex: 1,
        cellRenderer: DateCell,
      },
      {
        headerName: 'status',
        headerComponent: HeaderCell,
        field: 'frozen',
        width: 190,
        cellRenderer: StatusCell,
      },
      {
        pinned: 'right',
        field: 'action',
        headerComponent: HeaderCell,
        cellRenderer: UserListActionsComponent,
        width: 100,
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

  updatePage(page) {
    this.catchPagination(page);
    this.getUsersList();
  }

  updateFilter(event) {
    this.catchFilterData(event?.formValue);
    this.getUsersList();
  }

  gridReady(params: GridReadyEvent) {
    this.gridOptions.api.refreshHeader();
    this.getUsersList();

    // this.usersManagementService.getAllGroups().subscribe(res => {
    //   this.listOfInputs['groups'].data = res.data;
    // });

    // this.usersManagementService.getAllRoles().subscribe(res => {
    //   this.listOfInputs['roles'].data = res;
    // });
  }

  /**
   * This method is responsible for get Users list from "usersManagementService" service.
   */
  getUsersList() {
    this.usersManagementService
      .getAllUsers(this.paginationConfig.current_page, this.paginationConfig.filter)
      .subscribe((res: any) => {
        this.rowData = res.data ? res.data : [];
        this.gridOptions?.api?.setRowData(this.rowData);
        this.gridOptions.api.refreshCells({ force: true });
        // this.catchColumnsMeta(res.meta);
        if (res.meta) this.paginationConfig.last_page = res.meta.last_page;
      });
  }
  /**
   * this method is responsible for redirect the user to "add user" page
   */
  openAddNewUser() {
    this.router.navigate(['add'], { relativeTo: this.route });
  }

  /**
   * Responsible for viewing the User Info dialog when clicking on one of [columns] Array columns.
   */
  rowClicked(e: RowClickedEvent) {
    const columns = ['employee_number', 'name', 'email', 'registration_date'];
    const showImpersonate = localStorage.getItem('impersonatedUser');

    if (columns.includes(e.api.getFocusedCell()?.column.getColId())) {
      this.dialog.openDialog(UserInfoDialogComponent, {
        size: 'l',
        data: { show: showImpersonate ? false : true, user: e.data },
      });
      return;
    }
    return;
  }

  openFilter() {
    this.drawer.toggle();
  }
}
