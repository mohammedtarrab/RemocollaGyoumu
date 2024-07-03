import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, GridReadyEvent } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { CompanyDepartmentService } from '../../services/company-department.service';
import { CompanyDepartmentActionCell } from '../../shared/cell-renderers/company-department-action-cell';
import { AddCompanyDepartmentComponent } from '../../shared/dialogs/add-company-department/add-company-department.component';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { ColorCell } from 'src/app/shared/components/color-cell/color-cell.component';
import { HeaderCompanyDepartmentsCell } from '../../shared/cell-renderers/header-company-deparments-cell.component';

@Component({
  selector: 'app-company-department',
  templateUrl: './company-department.component.html',
  styleUrls: ['./company-department.component.scss'],
})
/*
 * the table details which contains the main details of the table and the columns definitions
 */
export class CompanyDepartmentComponent extends AgGridComponent implements OnInit {
  public noRowsTemplate: any;
  public accessTranslation = availableRoutes.companyDetailsManagement + '.' + availableRoutes.companyDepartment;
  private rowData = [];
  private columnDefs: ColDef[] = [
    {
      field: 'color',
      cellRenderer: ColorCell,
      width: 50,
    },
    {
      field: 'name',
      headerName: 'department-name',
      flex: 1,
    },
    { field: 'employee_count', headerName: 'employee-count', flex: 1 },
    { field: 'created', cellRenderer: DateTranslateCell, headerName: 'date-created', flex: 1 },
    // the following code represent an action cell renderer contains edit and delete buttons
    {
      cellRenderer: CompanyDepartmentActionCell,
      headerComponent: HeaderCompanyDepartmentsCell,
      pinned: 'right',
      width: 100,
    },
  ];
  constructor(
    private transChild: TranslateService,
    private dialog: DialogService,
    private companyDepartmentService: CompanyDepartmentService
  ) {
    super(transChild);
    this.noRowsTemplate;
    this.gridOptions = {
      rowSelection: 'single',
      ...this.defaultGridOptions,
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      // onSelectionChanged: () => {},
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }
  gridReady(event: GridReadyEvent) {
    this.initAgGrid();
  }
  /**
   * this method is responsible for initializing the grid by getting backend data
   */
  initAgGrid() {
    this.companyDepartmentService.getCompanyDepartmentList(this.paginationConfig?.current_page).subscribe(res => {
      this.rowData = res.data;
      this.gridOptions.api.setRowData(this.rowData);
      this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
    });
  }
  /**
   * this method is responsible for adding department by opening "add company department" dialog
   */
  addDepartment(): void {
    this.dialog
      .openDialog(AddCompanyDepartmentComponent, {
        width: '500px',
        height: '240px',
        // size: 's',
      })
      .subscribe(data => {
        if (data) {
          this.companyDepartmentService.addDepartment(data).subscribe({
            next: res => {
              const data = { ...res.data, employee_count: res.data.employee_count ? res.data.employee_count : 0 };
              this.gridOptions.api.applyTransaction({ add: [data], addIndex: 0 });
            },
          });
        }
      });
  }
  updatePage(page) {
    this.catchPagination(page);
    this.initAgGrid();
  }
}
