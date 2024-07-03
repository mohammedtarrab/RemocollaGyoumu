import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { BodyScrollEndEvent, ColDef, GridReadyEvent } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { HeaderCell } from 'src/app/modules/users-management/shared/cellRenderer/header.component';
import { RolesCell } from 'src/app/modules/users-management/shared/cellRenderer/roles.component';
import { UserNameCell } from 'src/app/shared/components/ag-grid/cellRenderer/user-name.component';
import { UsersManagementService } from 'src/app/modules/users-management/users-management.service';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { CheckboxRenderer } from 'src/app/modules/users-management/shared/cellRenderer/checkbox-renderer.component';

@Component({
  selector: 'app-second-group-stepper',
  templateUrl: './second-group-stepper.component.html',
  styleUrls: ['./second-group-stepper.component.scss'],
})
/**
 * this component is responsible of the second step of the stepper component.
 */
export class SecondGroupStepperComponent extends AgGridComponent implements OnInit {
  @Input() secondFormGroup: UntypedFormGroup;
  public columnDefs: ColDef[];
  rowData = [];
  public noRowsTemplate: any;
  accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.groupList + '.add-group-second';
  accessTranslationUser = availableRoutes.usersManagement + '.' + availableRoutes.usersList;
  frameworkComponents;
  page = 1;
  loading = false;
  lastPage = [];

  constructor(
    private userManagementService: UsersManagementService,
    translateChild: TranslateService,
    fb: UntypedFormBuilder
  ) {
    super(translateChild);
    fb.group({
      groupName: ['', [Validators.required]],
    });
    this.frameworkComponents = {
      checkboxRenderer: CheckboxRenderer,
    };
    this.columnDefs = [
      {
        field: 'registered',
        cellRenderer: CheckboxRenderer,
        width: 50,
      },
      {
        headerName: 'employee-number',
        headerComponent: HeaderCell,
        field: 'employeeNumber',
        flex: 0.25,
      },
      {
        headerName: 'employee-name',
        headerComponent: HeaderCell,
        field: 'name',
        flex: 1,
        cellRenderer: UserNameCell,
      },
      {
        headerName: 'roles',
        headerComponent: HeaderCell,
        field: 'roles',
        width: 300,
        cellClass: 'role-cell',
        cellRenderer: RolesCell,
      },
      {
        headerName: 'email',
        headerComponent: HeaderCell,
        field: 'email',
        flex: 1,
      },
    ];

    this.gridOptions = {
      rowSelection: 'multiple',
      rowMultiSelectWithClick: true,
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      onSelectionChanged: () => {
        this.secondFormGroup.get('user_id').setValue(
          this.gridOptions.api.getSelectedRows().sort((a: any, b: any) => {
            return b.id - a.id;
          })
        );
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslationUser },
    };
  }
  gridReady(params: GridReadyEvent) {
    this.gridOptions.api.refreshHeader();
    this.userManagementService.getAllActiveUsers(this.page, true).subscribe(res => {
      this.rowData = res.data;
      this.gridOptions.api.setRowData(this.rowData);
    });
  }

  /**
   * this method is called when the scroll in the table ends.
   * @param {BodyScrollEndEvent} event - this event contains positions of the scroll and the rows.
   */
  onScrollEnd(event: BodyScrollEndEvent) {
    const lastRowTop = event.api?.getDisplayedRowAtIndex(event?.api?.getLastDisplayedRow())?.rowTop + 50;
    const scrollTop = event.top;

    if (scrollTop + 500 >= lastRowTop) {
      if (!this.loading && this.rowData.length == this.page * 15) {
        this.loading = true;
        this.page++;
        this.userManagementService.getAllActiveUsers(this.page, true).subscribe(res => {
          this.rowData = [...this.rowData, ...res.data];
          event?.api?.setRowData(this.rowData);
          this.loading = false;
        });
      }
    }
  }
}
