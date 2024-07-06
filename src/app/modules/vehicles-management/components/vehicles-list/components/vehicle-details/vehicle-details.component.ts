import { Component, OnInit } from '@angular/core';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Location } from '@angular/common';
import { availableRoutes } from 'src/app/core/constants/routes';
import { VehiclesManagementService } from 'src/app/modules/vehicles-management/services/vehicles-management.service';
import { fuelTypeValues } from 'src/app/modules/vehicles-management/shared/enums/fuel-type-';
import { ownershipValues } from 'src/app/modules/vehicles-management/shared/enums/ownership';
import { vehicleStatusesValues } from 'src/app/modules/vehicles-management/shared/enums/vehicle-statuses';
import { DriverRequiredIfValidator } from 'src/app/modules/vehicles-management/shared/validators/driver-required-if.validator';
/**
 * this component is responsible for showing vehicle details and edit vehicle details
 */
@Component({
  selector: 'app-vehicle-details',
  templateUrl: './vehicle-details.component.html',
  styleUrls: ['./vehicle-details.component.scss'],
})
export class VehicleDetailsComponent implements OnInit {
  ownershipValues = ownershipValues;
  vehicleStatusesValues = vehicleStatusesValues;
  fuelTypeValues = fuelTypeValues;
  accessTranslation = availableRoutes.vehiclesManagement + '.' + availableRoutes.vehiclesList;
  data: any;
  vehicleForm: UntypedFormGroup;
  editMode = false;
  sub: Subscription;
  constructor(
    private fb: FormBuilder,
    private vehiclesManagementService: VehiclesManagementService,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    if (this.location.getState()['editMode']) this.editMode = true;
  }
  back() {
    // this.router.navigate([this.backUrl]);
  }
  edit() {
    this.editMode = true;
  }
  delete() {}
  cancel() {
    this.editMode = false;
  }
  save() {}

  /**
   * this method is responsible for initializing the form group
   */
  private initFormGroup() {
    this.vehicleForm = this.fb.group(
      {
        ...this.vehiclesManagementService.buildVehicleFormGroup.controls,
        driversLicense: [{ value: null, disabled: true }],
      },
      {
        validator: DriverRequiredIfValidator('ownership', ['driver']),
      }
    );
  }
}
