import { AbstractControl, UntypedFormControl, UntypedFormGroup } from '@angular/forms';

export class NumberValidator {
  /**
   * Validator that checks if the control value is a valid number.
   *
   * @param {UntypedFormControl} c - The form control.
   * @returns {null | { numberValidation: true }} Null if validation passes, an error object otherwise.
   */
  static numberValidator(c: UntypedFormControl) {
    if (!c.value) return null;
    if (Number.isNaN(+c.value) || (typeof c.value == 'string' && c.value?.trim() === '')) {
      c.markAsTouched();
      return { numberValidation: true };
    }
    return null;
  }

  /**
   * Validator that checks if the control value is a valid floating-point number.
   *
   * @param {UntypedFormControl} c - The form control.
   * @returns {null | { numberValidation: true }} Null if validation passes, an error object otherwise.
   */
  static floatValidator(c: UntypedFormControl) {
    if (!c.value) return null;
    if (Number.isNaN(+c.value)) {
      c.markAsTouched();
      return { numberValidation: true };
    }
    return null;
  }

  /**
   * Validator that checks if the values of two controls represent a valid number range.
   *
   * @param {string} firstControl - The name of the first control.
   * @param {string} secondControl - The name of the second control.
   * @param {boolean} [equal=true] - Flag indicating whether the range is inclusive (equal) or exclusive.
   * @param {string} [firstTransName] - Translation name for the first control in case of an error.
   * @param {string} [secondTransName] - Translation name for the second control in case of an error.
   * @returns {(formGroup: UntypedFormGroup) => null | { number_range_failed: true }} Function that performs the validation.
   */
  static NumberRange(
    firstControl: string,
    secondControl: string,
    equal: boolean = true,
    firstTransName?: string,
    secondTransName?: string
  ) {
    return (formGroup: UntypedFormGroup) => {
      const first = formGroup.controls[firstControl];
      const second = formGroup.controls[secondControl];
      if (typeof second.value !== 'number' || typeof first.value !== 'number') {
        return null;
      } else if (!equal && second.value < first.value) {
        first.setErrors({ numberRangeFailed: { first: firstTransName, second: secondTransName } });
        return { number_range_failed: true };
      } else if (equal && second.value <= first.value) {
        first.setErrors({ [secondControl]: true });
        return { number_range_failed: true };
      } else {
        first.setErrors(null);
        return null;
      }
    };
  }

  /**
   * Validator that checks if the control value is a valid integer number.
   *
   * @param {AbstractControl} control - The abstract control.
   * @returns {null | { notNumber: true } | { required: true }} Null if validation passes, an error object otherwise.
   */
  static onlyNumbers(control: AbstractControl): { [s: string]: any } | null {
    const value = control.value;
    if (!value) return null;
    if (value < 0 || value % 1 !== 0 || value.toString().includes('.') || value.toString().includes('+')) {
      control.markAsTouched();
      return { notNumber: true };
    }
    if (typeof value === 'string' && value?.trim() === '') {
      control.markAsTouched();
      return { required: true };
    }
    if (Number.isNaN(+value)) {
      control.markAsTouched();
      return { notNumber: true };
    }
    return null;
  }
}
