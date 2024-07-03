import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { VehiclesListComponent } from './components/vehicles-list/vehicles-list.component';
import { VehicleDetailsComponent } from './components/vehicles-list/components/vehicle-details/vehicle-details.component';
import { DriversLicensesListComponent } from './components/drivers-licenses-list/drivers-licenses-list.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: availableRoutes.vehiclesList,
    pathMatch: 'full',
  },
  {
    path: availableRoutes.vehiclesList,
    data: { breadcrumb: availableRoutes.vehiclesList },
    children: [
      {
        path: '',
        data: { breadcrumb: '' },
        component: VehiclesListComponent,
      },
      {
        path: availableRoutes.vehiclesDetails + '/:id',
        data: { breadcrumb: availableRoutes.vehiclesDetails },
        component: VehicleDetailsComponent,
      },
    ],
  },
  {
    path: availableRoutes.driversLicensesList,
    data: { breadcrumb: availableRoutes.driversLicensesList },
    children: [
      {
        path: '',
        data: { breadcrumb: '' },
        component: DriversLicensesListComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VehiclesManagementRoutingModule {}
