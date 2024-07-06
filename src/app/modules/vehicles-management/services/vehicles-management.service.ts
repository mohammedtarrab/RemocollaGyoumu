import { Injectable } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import * as moment from 'moment';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { DriverRequiredIfValidator } from '../shared/validators/driver-required-if.validator';

@Injectable({
  providedIn: 'root',
})
export class VehiclesManagementService {
  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService,
    private fb: FormBuilder
  ) {}

  /**
   * this method is responsible for getting vehicle list backend data that is filtered by [year,month,page,filterObj]
   * @param year - the year you want to filter on
   * @param month - the month you want to filter on
   * @param page - the page you want to filter on
   * @param filterObj - contains all filter forms and its value
   */
  getVehiclesManagementList(year?: string, month?: string, page?: number, filterObj?: any) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters('', (qs: QueryStringParameters) => {
      for (let key in filterObj) {
        if (filterObj[key]) {
          qs.push(`filter[${key}]`, `${filterObj[key]}`);
        }
      }
      qs.push('page', page);
      if (year && month) {
        qs.push('month', month);
        qs.push('year', year);
      }
    });
    return this.apiHttpService.get(url);
  }

  /**
   * Adds a new vehicle to the backend.
   * @param data - The data for the new vehicle.
   * @returns Observable of the response data.
   */
  addVehicle(data) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('');
    return this.apiHttpService.post(url, this.vehicleFormPatcher(data));
  }

  /**
   * Updates the renewal date of a specific vehicle column.
   * @param id - The ID of the vehicle to update.
   * @param data - The data containing the new date value.
   * @param columnName - The name of the column to update.
   * @returns Observable of the response data.
   */
  renewDate(id, data, columnName) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('vehicles-management', [columnName]);
    return this.apiHttpService.put(url, data);
  }

  /**
   * Getter for the vehicle form group.
   */
  get buildVehicleFormGroup() {
    return this.fb.group(
      {
        vin: [
          null,
          [
            Validators.required,
            Validators.minLength(10),
            control => FieldLengthValidator.maxNotRequired(18),
            WhiteSpaceValidator.noWhiteSpace,
          ],
        ],
        driver: [null],
        vehicleName: [
          null,
          [Validators.required, WhiteSpaceValidator.noWhiteSpace, control => FieldLengthValidator.maxNotRequired(15)],
        ],
        make: [
          null,
          [Validators.required, WhiteSpaceValidator.noWhiteSpace, control => FieldLengthValidator.maxNotRequired(15)],
        ],
        model: [
          null,
          [Validators.required, WhiteSpaceValidator.noWhiteSpace, control => FieldLengthValidator.maxNotRequired(30)],
        ],
        color: [null, [control => FieldLengthValidator.maxNotRequired(4)]],
        plateNumber: [null, [control => FieldLengthValidator.maxNotRequired(6)]],
        fuelType: [1, [Validators.required]],
        ownership: [1, [Validators.required]],
        status: [1, [Validators.required]],
        insurancePolicy: [null, [Validators.required]],
        vehicleInspection: [null, [Validators.required]],
        year: [null],
        month: [null],
      },
      {
        validator: DriverRequiredIfValidator('ownership', ['driver']),
      }
    );
  }

  /**
   * Formats a date using the 'yyyy-MM-DD' format.
   * @param date - The date to format.
   * @returns The formatted date.
   */
  private formatDate(date): string {
    return date ? moment(date).format('yyyy-MM-DD') : null;
  }

  /**
   * Patches the vehicle form data before sending it to the backend.
   * @param data - The data to patch.
   * @returns The patched data.
   */
  private vehicleFormPatcher(data): any {
    return {
      ...data,
      vehicleRegistration: this.formatDate(data.vehicleRegistration),
      insurancePolicy: this.formatDate(data.insurancePolicy),
      vehicleInspection: this.formatDate(data.vehicleInspection),
    };
  }
}
