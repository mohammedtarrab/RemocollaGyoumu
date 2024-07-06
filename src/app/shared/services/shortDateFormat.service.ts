import { Injectable } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import * as moment from 'moment';

/**
 * A service for transforming date values in a form to a short date format.
 * @example
 * ```typescript
 * // In your component notice how we want to convert from timezone date for short date.
 * const formValue = { startDate: new Date(), endDate: new Date() };
 * const controlNames = ['startDate', 'endDate'];
 * const transformedValue = shortDateFormatService.transformToShortDate(formValue, controlNames);
 * ```
 */
@Injectable({ providedIn: 'root' })
export class ShortDateFormatService {
  /**
   * Transforms date values in a form to a short date format.
   * @param {any} formValue - The form value containing date values to be transformed.
   * @param {string[]} controlNames - The names of the controls containing date values.
   * @returns {UntypedFormGroup} - The form value with date values transformed to the short date format.
   */
  transformToShortDate(formValue: any, controlNames: string[]): UntypedFormGroup {
    /**
     * Transforms a single date control value to the short date format using the 'yyyy-MM-DD' format.
     * @param {string} name - The name of the control.
     */
    const transformDateControl = (name: string): void => {
      if (formValue[name]) {
        formValue[name] = moment(formValue[name]).format('yyyy-MM-DD');
      } else {
        formValue[name] = null;
      }
    };

    // Iterate through control names and transform date values
    controlNames.forEach(transformDateControl);

    return formValue;
  }
}
