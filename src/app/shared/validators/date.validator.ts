import { UntypedFormGroup } from '@angular/forms';
import * as moment from 'moment';
import { DateEdit } from 'src/app/modules/employee-profile-management/components/employee-personal-details/interfaces/date.interface';

/**
 * Validator that checks if one date is greater than or equal to another date within a form group.
 *
 * @param {string} controlName - The name of the control representing the first date.
 * @param {string} matchingControlName - The name of the control representing the second date.
 * @param {boolean} [withDay=false] - Optional flag indicating whether to consider the day in the comparison.
 * @returns {(formGroup: UntypedFormGroup) => void} A validator function for the specified date comparison.
 */
export function MustGreat(controlName: string, matchingControlName: string, withDay?: boolean) {
  return (formGroup: UntypedFormGroup) => {
    const control = formGroup.controls[controlName];
    const matchingControl = formGroup.controls[matchingControlName];

    if (
      !control ||
      !matchingControl ||
      ((control.invalid || matchingControl.invalid) && !matchingControl.hasError(controlName))
    ) {
      return;
    }
    if (!matchingControl.value.year || !matchingControl.value.month || (!matchingControl.value.day && withDay)) return;
    let matchYear = control.value.year === matchingControl.value.year;
    let matchMonth = control.value.month === matchingControl.value.month;
    if (
      control.value.year > matchingControl.value.year ||
      (matchYear && control.value.month > matchingControl.value.month) ||
      (matchYear && matchMonth && control.value.day >= matchingControl.value.day)
    ) {
      matchingControl.setErrors({ [controlName]: true });
    } else {
      matchingControl.setErrors(null);
    }
  };
}

/**
 * Validator that compares two dates within a form group and sets an error if the condition is not met.
 *
 * @param {string} controlName - The name of the control representing the first date.
 * @param {string} matchingControlName - The name of the control representing the second date.
 * @param {string} errorMsg - The error message key to set if the condition is not met.
 * @returns {(formGroup: UntypedFormGroup) => void} A validator function for the specified date comparison.
 */
export function DatesComparison(controlName: string, matchingControlName: string, errorMsg: string) {
  return (formGroup: UntypedFormGroup) => {
    const control = formGroup.controls[controlName];
    const matchingControl = formGroup.controls[matchingControlName];
    if (control.value && !matchingControl.value) {
      matchingControl.setErrors({ required: true });
      matchingControl.markAsTouched();
    }
    if (matchingControl.value) {
      matchingControl.setErrors(null);
    }
    if (
      !control.value ||
      !matchingControl.value ||
      ((control.invalid || matchingControl.invalid) && !matchingControl.hasError(controlName))
    ) {
      return;
    }
    const date = new Date(control.value);
    const matchingDate = new Date(matchingControl.value);
    if (date > matchingDate || moment(date).format('yyyy-MM-DD') == moment(matchingDate).format('yyyy-MM-DD')) {
      matchingControl.markAsTouched();
      matchingControl.setErrors({ [errorMsg]: true });
    } else {
      matchingControl.setErrors(null);
    }
    matchingControl.markAsTouched();
  };
}

/**
 * Validator that enforces the required validation based on the presence of values in two controls within a form group.
 *
 * @param {string} controlName - The name of the control to validate.
 * @param {string} matchingControlName - The name of the control whose presence triggers the required validation.
 * @returns {(formGroup: UntypedFormGroup) => void} A validator function for the required validation.
 */
export function RequiredIfValidator(controlName: string, matchingControlName: string) {
  return (formGroup: UntypedFormGroup) => {
    const control = formGroup.controls[controlName];
    const matchingControl = formGroup.controls[matchingControlName];
    if (!control.valid && !matchingControl.valid) {
      return;
    }
    if (typeof control.value !== 'number' && typeof matchingControl.value !== 'number') {
      control.setErrors(null);
      control.markAsTouched();
      matchingControl.setErrors(null);
      matchingControl.markAsTouched();
      return;
    } else if (typeof control.value !== 'number' && typeof matchingControl.value === 'number') {
      control.setErrors({ required: true });
      control.markAsTouched();
      return;
    } else if (typeof control.value === 'number' && typeof matchingControl.value !== 'number') {
      matchingControl.setErrors({ required: true });
      matchingControl.markAsTouched();
      return;
    }

    control.setErrors(null);
    matchingControl.setErrors(null);
    return;
  };
}

/**
 * Validator that checks if the birth date in a form group is valid based on a provided DateEdit interface.
 *
 * @param {DateEdit} dateBirth - The DateEdit interface representing the expected birth date.
 * @param {boolean} [nullable=false] - Optional flag indicating whether the date is nullable.
 * @returns {(formGroup: UntypedFormGroup) => null | { date_of_birth: true }} A validator function for the birth date.
 */
export function BirthDate(dateBirth?: DateEdit, nullable: boolean = false) {
  return (formGroup: UntypedFormGroup) => {
    const control = formGroup;
    if (formGroup.invalid || !dateBirth || !dateBirth.year) {
      return null;
    }
    if (nullable && (!control.value.year || !control.value.month || !control.value.day)) return null;
    let matchYear = control.value.year === dateBirth.year;
    let matchMonth = control.value.month === dateBirth.month;

    if (
      control.value.year < dateBirth.year ||
      (matchYear && control.value.month < dateBirth.month) ||
      (matchYear && matchMonth && control.value.day <= dateBirth.day)
    ) {
      return { date_of_birth: true };
    } else {
      control.setErrors(null);
      return null;
    }
  };
}

/**
 * Validator that checks if the join date in a form group is valid based on a provided DateEdit interface.
 *
 * @param {DateEdit} dateBirth - The DateEdit interface representing the expected join date.
 * @returns {(formGroup: UntypedFormGroup) => null | { joining_date: true }} A validator function for the join date.
 */
export function JoinDate(dateBirth?: DateEdit) {
  return (formGroup: UntypedFormGroup) => {
    const control = formGroup;

    if (formGroup.invalid || !dateBirth || !dateBirth.year) {
      return null;
    }
    let matchYear = control.value.year === dateBirth.year;
    let matchMonth = control.value.month === dateBirth.month;
    if (
      control.value.year < dateBirth.year ||
      (matchYear && control.value.month < dateBirth.month) ||
      (matchYear && matchMonth && control.value.day <= dateBirth.day)
    ) {
      return { joining_date: true };
    } else {
      control.setErrors(null);
      return null;
    }
  };
}

/**
 * Validator that checks if both year and month are either both present or both absent within a form group.
 *
 * @returns {(formGroup: UntypedFormGroup) => null | { required: true }} A validator function for the full or null date.
 */
export function FullOrNullDate() {
  return (formGroup: UntypedFormGroup) => {
    const control = formGroup;

    if (control.invalid) {
      return null;
    }
    let year = control.value.year;
    let month = control.value.month;
    if ((year && !month) || (!year && month)) {
      control.setErrors({ required: true });
      return { required: true };
    } else {
      control.setErrors(null);
      return null;
    }
  };
}

/**
 * Validator that checks if either all or none of year, month, and day are present within a form group.
 *
 * @returns {(formGroup: UntypedFormGroup) => null | { full_date: true }} A validator function for the full or null date with days.
 */
export function FullOrNullDateWithDays() {
  return (formGroup: UntypedFormGroup) => {
    const control = formGroup;

    if (control.invalid) {
      return null;
    }
    let count = 0;
    let year = control.value.year;
    let month = control.value.month;
    let day = control.value.day;
    count = (year ? 1 : 0) + (month ? 1 : 0) + (day ? 1 : 0);
    if (count > 0 && count < 3) {
      control.setErrors({ full_date: true });
      return { full_date: true };
    } else {
      control.setErrors(null);
      return null;
    }
  };
}
