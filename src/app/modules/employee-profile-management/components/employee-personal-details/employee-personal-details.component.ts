import { Location } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EditModeHandlingService } from 'src/app/shared/services/edit-mode-handling.service';
import { EmployeeManagementService } from '../../shared/services/employee-profile.service';
import { tap } from 'rxjs/operators';
import { Address } from './interfaces/address.interface';
/**
 * Component for displaying and managing personal details of an employee.
 * Handles the display of personal details and allows editing in the edit mode.
 */
@Component({
  selector: 'epm-personal-details',
  templateUrl: './employee-personal-details.component.html',
  styleUrls: ['./employee-personal-details.component.scss'],
})
export class EmployeePersonalDetailsComponent implements OnInit, OnDestroy {
  public accessTranslation = availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails;
  public selectedEmployeeName;
  private subscription: Subscription;
  constructor(
    private employeeProfileService: EmployeeManagementService,
    public editTrigger: EditModeHandlingService,
    private route: ActivatedRoute,
    private _location: Location
  ) {}

  ngOnInit(): void {
    let id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.employeeProfileService
        .getEmployeePersonalDetails(+id)
        .pipe(
          tap(res => {
            this.patchAddress(res);
          })
        )
        .subscribe(res => {
          this.employeeProfileService.employeeDetails.next(res);
        });
    }
    this.subscription = this.employeeProfileService.employeeDetails.subscribe(employee => {
      this.selectedEmployeeName = employee?.data;
    });
  }

  /**
   * Retrieves an empty address object with the specified type.
   * @param {any} type - The type of the address.
   * @return {Address} An empty address object.
   */
  getAddress(type?: any): Address {
    return {
      city: '',
      prefecture: '',
      town_building_number: '',
      zip_code: '',
      type,
      landline_number: null,
      label: this.employeeProfileService.addressesEnum[type],
    };
  }

  /**
   * Patches the address details from the response.
   * @param {any} res - The response containing personal details.
   * @public
   */
  patchAddress(res) {
    const addresses = [];
    const originAddresses: Address[] = res.data.personalDetail.addresses || [];
    for (let address in this.employeeProfileService.addressesEnum) {
      const add = originAddresses.find(org => org.type == address);
      if (add) {
        const copy = this.getAddress(String(add.type));
        addresses.push({ ...copy, ...add, type: String(add.type) });
      } else addresses.push(this.getAddress(address));
    }
    res.data.personalDetail.addresses = addresses;
  }

  /**
   * Navigates back to the previous location.
   */
  back() {
    this._location.back();
  }

  /**
   * Cleans up resources when the component is destroyed.
   */
  ngOnDestroy(): void {
    this.employeeProfileService.employeeDetails.next(null);
    this.editTrigger.setPageEditMode('');
    this.subscription?.unsubscribe();
  }
}
