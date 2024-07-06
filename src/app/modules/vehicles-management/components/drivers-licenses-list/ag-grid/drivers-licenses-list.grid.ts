import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
// import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { VehiclesManagementService } from '../../../services/vehicles-management.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DriversLicensesListActionsCell } from '../../../shared/cell-renderers/drivers-licenses-list-actions-cell/drivers-licenses-list-actions-cell';
import { licenseClassValues } from '../../../shared/enums/license-class';
import { M7DateCellComponent } from '../../../shared/cell-renderers/m7-date-cell/m7-date-cell.component';
import { DriversLicensesListHeaderCell } from '../../../shared/cell-renderers/drivers-licenses-list-cell';

@Component({
  template: '',
})
export class DriversLicensesListGrid extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.vehiclesManagement + '.' + availableRoutes.driversLicensesList;
  noRowsTemplate: any;
  public listOfInputs = {
    employeeNumber: { name: 'employee-number', type: 'input', control: 'employeeNumber' },
    driver: { name: 'driver', type: 'input', control: 'driver' },
    licenseNumber: { name: 'license-number', type: 'input', control: 'licenseNumber' },
    licenseClass: {
      name: 'license-class',
      type: 'enum',
      control: 'licenseClass',
      data: [
        { value: 1, key: 'A' },
        { value: 2, key: 'B' },
        { value: 3, key: 'C' },
        { value: 4, key: 'D' },
      ],
      translate: false,
    },
  };
  private columnDefs: (ColDef | ColGroupDef)[] = [
    {
      field: 'employeeNumber',
      headerName: 'employee-number',
      flex: 1,
    },
    {
      field: 'driver',
      headerName: 'driver',
      flex: 1,
    },
    {
      field: 'licenseNumber',
      headerName: 'license-number',
      flex: 1,
    },
    {
      field: 'licenseClass',
      headerName: 'license-class',
      flex: 1,
      cellRenderer: params => licenseClassValues[params.value - 1].key,
    },
    {
      field: 'driversLicense',
      headerName: 'drivers-license',
      flex: 1,
      cellRenderer: M7DateCellComponent,
    },
    {
      field: 'remainingPeriod',
      headerName: 'remaining-period',
      flex: 1.5,
    },
    {
      field: 'actions',
      pinned: 'right',
      width: 100,
      headerComponent: DriversLicensesListHeaderCell,
      cellRenderer: DriversLicensesListActionsCell,
    },
  ];
  constructor(
    public transChild: TranslateService,
    public router: Router,
    public route: ActivatedRoute,
    public vehiclesManagementService: VehiclesManagementService,
    public dialogService: DialogService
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
      onRowClicked: e => {
        if (e.api.getFocusedCell()?.column.getColId() !== 'actions') {
          // this.router.navigate([availableRoutes.certificateDetails, e.data.id], { relativeTo: this.route });
        }
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }
}
