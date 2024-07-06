import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, GridReadyEvent, RowClickedEvent } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DateCell } from '../../shared/cellRenderer/date-cell.component';
import { HeaderGroupCell } from '../../shared/cellRenderer/header-group.component';
import { HeaderCell } from '../../shared/cellRenderer/header.component';
import { RolesCell } from '../../shared/cellRenderer/roles.component';
import { StatusCell } from '../../shared/cellRenderer/status-cell.component';
import { UsersManagementService } from '../../users-management.service';
import { GroupCellAction } from './cellRenderer/action.cell';
import { ViewGroupComponent } from './dialogs/view-group/view-group.component';
import { ColorCell } from 'src/app/shared/components/color-cell/color-cell.component';
/**
 * Represents the table details which contains the main details of the table and the columns definitions
 */
@Component({
  selector: 'app-group-list',
  templateUrl: './group-list.component.html',
  styleUrls: ['./group-list.component.scss'],
})
export class GroupListComponent extends AgGridComponent implements OnInit, OnDestroy, GridList {
  public accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.groupList;
  public rowData = [];
  public columnDefs: ColDef[];
  /*
   * listOfInputs is responsible for the filter definitions ( type , name ,data , ...)
   */
  public listOfInputs = {
    name: { name: 'group-name', type: 'input', control: 'name' },
    roles: {
      name: 'roles',
      type: 'selector',
      control: 'roles',
      withId: true,
      data: [],
      translate: false,
      multiple: true,
      callApiFunction: () => this.usersManagementService.getAllRoles(true),
    },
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
    private router: Router,
    private route: ActivatedRoute,
    private dialog: DialogService,
    public usersManagementService: UsersManagementService,
    translateChild: TranslateService
  ) {
    super(translateChild);
    this.columnDefs = [
      {
        field: 'color',
        cellRenderer: ColorCell,
        width: 50,
      },
      {
        headerName: 'group-name',
        field: 'name',
        headerComponent: HeaderCell,
        flex: 1,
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
        headerName: 'date-created',
        headerComponent: HeaderCell,
        field: 'date_created',
        flex: 1,
        cellRenderer: DateCell,
      },
      {
        headerName: 'status',
        headerComponent: HeaderCell,
        field: 'frozen',
        width: 220,
        cellRenderer: StatusCell,
      },
      {
        headerComponent: HeaderGroupCell,
        pinned: 'right',
        cellRenderer: GroupCellAction,
        width: 100,
      },
    ];
    this.gridOptions = {
      ...this.defaultGridOptions,
      rowSelection: 'single',
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation },
    };
  }
  /**
   * this method is responsible for updating the pagination when the user changes his page
   * @param {number} page - page number.
   */
  updatePage(page: number) {
    this.catchPagination(page);
    this.getGroupsList();
  }

  /**
   * this method is responsible for updating the filter when the user changes his filter and hit apply
   * @param {number} event - filtered data.
   */
  updateFilter(event) {
    this.catchFilterData(event?.formValue);
    this.getGroupsList();
  }

  /**
   * this method is triggered when the grid loads
   * @param {number} params -  grid options that provided by ag-grid library.
   */
  gridReady(params: GridReadyEvent) {
    this.gridOptions.api.refreshHeader();
    this.getGroupsList();
  }

  /**
   * this method is responsible for getting the backend data and assigning it to local variables
   */
  getGroupsList() {
    this.usersManagementService
      .getAllGroups(this.paginationConfig.current_page, this.paginationConfig.filter)
      .subscribe((res: any) => {
        this.rowData = res.data ? res.data : [];
        this.gridOptions?.api?.setRowData(res.data);
        if (res.meta) this.paginationConfig.last_page = res.meta.last_page;
      });
  }

  /**
   * this method is triggered when the user click a row in the table
   * @param {RowClickedEvent} e -  row clicked event that provided by ag-grid library.
   */
  rowClicked(e: RowClickedEvent) {
    const columnsNames = ['id', 'name', 'date_created'];
    if (columnsNames.indexOf(e.api.getFocusedCell()?.column.getColId()) >= 0) {
      this.dialog.openDialog(ViewGroupComponent, {
        size: 'l',
        data: e.data.id,
      });
      return;
    }
    return;
  }

  /**
   * this method is responsible for redirecting the user to add a new group page to add one when the user clicks on the "add group" button
   */
  addNewGroup() {
    // this.router.navigateByUrl('layout/users-management/groups-list/add');
    this.router.navigate(['add'], { relativeTo: this.route, queryParams: {} });
  }

  /*
   * openFilter method is responsible for toggling the filter sidebar
   */
  /**
   * this method is responsible for toggling the filter sidebar
   * @param {RowClickedEvent} e -  row clicked event that provided by ag-grid library.
   */
  openFilter(drawer) {
    drawer.toggle();
  }
}
