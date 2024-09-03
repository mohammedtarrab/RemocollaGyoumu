import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function ExistingCategoryValidator(existingCategories: string[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null; // Don't validate empty values, as other validators will handle it
    }
    const isExisting = existingCategories.includes(control.value.trim().toLowerCase());
    if (isExisting) control.markAsTouched();
    return isExisting ? { nameAlreadyExist: true } : null;
  };
}
