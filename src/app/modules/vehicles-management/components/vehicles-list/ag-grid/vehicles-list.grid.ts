import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { VehiclesManagementService } from '../../../services/vehicles-management.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { OwnershipCellComponent } from '../../../shared/cell-renderers/ownership-cell/ownership-cell.component';
import { VehicleStatusCellComponent } from '../../../shared/cell-renderers/vehicle-status-cell/vehicle-status-cell.component';
import { M7DateCellComponent } from '../../../shared/cell-renderers/m7-date-cell/m7-date-cell.component';
import { VehiclesListHeaderCell } from '../../../shared/cell-renderers/vehicles-list-cell';
import { VehiclesListActionsCell } from '../../../shared/cell-renderers/vehicles-list-actions-cell/vehicles-list-actions-cell';
/**
 * VehiclesListGrid is a component that extends AgGridComponent and displays a grid of vehicles.
 */
@Component({
  template: '',
})
export class VehiclesListGrid extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.vehiclesManagement + '.' + availableRoutes.vehiclesList;
  noRowsTemplate: any;
  public listOfInputs = {
    vehicleName: { name: 'vehicle-name', type: 'input', control: 'vehicleName' },
    ownership: {
      name: 'ownership',
      type: 'enum',
      control: 'ownership',
      data: [
        { value: 1, key: 'employee' },
        { value: 2, key: 'company' },
      ],
      translate: true,
    },
    driver: { name: 'driver', type: 'input', control: 'driver' },
    status: {
      name: 'status',
      type: 'enum',
      control: 'status',
      data: [
        { value: 1, key: 'in-service' },
        { value: 2, key: 'out-of-service' },
      ],
      translate: true,
    },
  };
  private columnDefs: (ColDef | ColGroupDef)[] = [
    {
      field: 'vehicleNumber',
      headerName: 'vehicle-number',
      flex: 1,
    },
    {
      field: 'vehicleName',
      headerName: 'vehicle-name',
      flex: 1,
    },
    {
      field: 'driver',
      headerName: 'driver',
      flex: 1,
    },
    {
      field: 'ownership',
      headerName: 'ownership',
      flex: 1,
      cellRenderer: OwnershipCellComponent,
    },
    {
      field: 'status',
      headerName: 'status',
      flex: 1,
      cellRenderer: VehicleStatusCellComponent,
    },
    {
      field: 'vehicleRegistration',
      headerName: 'vehicle-registration',
      flex: 1,
      cellRenderer: M7DateCellComponent,
    },
    {
      field: 'insurancePolicy',
      headerName: 'insurance-policy',
      flex: 1,
      cellRenderer: M7DateCellComponent,
    },
    {
      field: 'driversLicense',
      headerName: 'drivers-license',
      flex: 1,
      cellRenderer: M7DateCellComponent,
    },
    {
      field: 'vehicleInspection',
      headerName: 'vehicle-inspection',
      flex: 2,
      cellRenderer: M7DateCellComponent,
    },
    {
      field: 'actions',
      pinned: 'right',
      width: 100,
      headerComponent: VehiclesListHeaderCell,
      cellRenderer: VehiclesListActionsCell,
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
        // this condition is used to check if the user hasn't clicked on the actions column
        if (e.api.getFocusedCell()?.column.getColId() !== 'actions') {
          this.router.navigate([availableRoutes.vehiclesDetails, e.data.id], { relativeTo: this.route });
        }
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }
}
