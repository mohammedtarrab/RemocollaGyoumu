import { NgModule } from '@angular/core';
import { VehiclesListHeaderCell } from './shared/cell-renderers/vehicles-list-cell';
import { DriversLicensesListHeaderCell } from './shared/cell-renderers/drivers-licenses-list-cell';
import { M7RenewDateDialog } from './shared/dialogs/m7-renew-date/m7-renew-date.dialog';
import { UnassignLicenseDialog } from './shared/dialogs/unassign-license/unassign-license.dialog';
import { AssignLicenseDialog } from './shared/dialogs/assign-license/assign-license.dialog';
import { AddVehicleDialog } from './shared/dialogs/add-vehicle/add-vehicle.dialog';
import { SharedModule } from 'src/app/shared/shared.module';
import { VehiclesManagementRoutingModule } from './vehicles-management-routing.module';
import { VehiclesListComponent } from './components/vehicles-list/vehicles-list.component';
import { VehicleDetailsComponent } from './components/vehicles-list/components/vehicle-details/vehicle-details.component';
import { DriversLicensesListComponent } from './components/drivers-licenses-list/drivers-licenses-list.component';
import { DriversLicensesListActionsCell } from './shared/cell-renderers/drivers-licenses-list-actions-cell/drivers-licenses-list-actions-cell';
import { OwnershipCellComponent } from './shared/cell-renderers/ownership-cell/ownership-cell.component';
import { VehicleStatusCellComponent } from './shared/cell-renderers/vehicle-status-cell/vehicle-status-cell.component';
import { M7DateCellComponent } from './shared/cell-renderers/m7-date-cell/m7-date-cell.component';
import { VehiclesListActionsCell } from './shared/cell-renderers/vehicles-list-actions-cell/vehicles-list-actions-cell';

@NgModule({
  declarations: [
    VehiclesListHeaderCell,
    DriversLicensesListHeaderCell,
    M7RenewDateDialog,
    UnassignLicenseDialog,
    DriversLicensesListActionsCell,
    AssignLicenseDialog,
    AddVehicleDialog,
    VehiclesListComponent,
    VehicleDetailsComponent,
    DriversLicensesListComponent,
    OwnershipCellComponent,
    VehicleStatusCellComponent,
    M7DateCellComponent,
    VehiclesListActionsCell,
  ],
  imports: [SharedModule, VehiclesManagementRoutingModule],
  exports: [],
})
export class VehiclesManagementModule {}
