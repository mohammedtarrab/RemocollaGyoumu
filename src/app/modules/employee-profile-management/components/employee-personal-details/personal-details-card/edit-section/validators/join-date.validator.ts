import { UntypedFormGroup } from '@angular/forms';

/**
 * Validator function to ensure that the joining date is smaller than the resigned date
 * or the start date, if applicable. This validator is used in conjunction with the Angular Reactive Forms.
 * If the validation fails, the respective error flag is set on the control.
 * @param {UntypedFormGroup} form - The form group containing the controls for joining date, resigned date, and start date.
 * @return {null} Returns null if the validation passes, otherwise sets the error on the appropriate control.
 */
export function joinMustSmaller(form: UntypedFormGroup): void {
  let resigned_date = form.get('resigned_date');
  let joining_date = form.get('joining_date');
  let start = form.get('start');

  if (
    (joining_date.valid || joining_date.hasError('resigned_date')) &&
    resigned_date.value &&
    resigned_date.value.year
  ) {
    return checkDate(joining_date, resigned_date, 'resigned_date');
  }
  if ((joining_date.valid || joining_date.hasError('start_date')) && start.value && start.value.year) {
    return checkDate(joining_date, start, 'start_date');
  }

  return null;
}

/**
 * Helper function to compare two date controls and set the error flag if the first date is greater than or equal to the second date.
 * @param {any} firstControl - The control representing the first date.
 * @param {any} secondControl - The control representing the second date.
 * @param {string} errorFlag - The error flag to be set if the validation fails.
 */
function checkDate(firstControl: any, secondControl: any, errorFlag: string): void {
  let matchYear = firstControl.value.year === secondControl.value.year;
  let matchMonth = firstControl.value.month === secondControl.value.month;

  if (
    firstControl.value.year > secondControl.value.year ||
    (matchYear && firstControl.value.month > secondControl.value.month) ||
    (matchYear && matchMonth && firstControl.value.day >= secondControl.value.day)
  ) {
    firstControl.setErrors({ [errorFlag]: true });
  } else {
    firstControl.setErrors(null);
  }
}
