import { UntypedFormGroup } from '@angular/forms';

export function startDateValidator(controlName: string, matchingControlName: string) {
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
    if (typeof control.value == 'number') {
      if (control.value >= matchingControl.value) {
        formGroup.controls['startTime'].setErrors({ eventValidator: true });
      } else {
        formGroup.controls['startTime'].setErrors(null);
      }
    } else {
      if (new Date(control.value) >= new Date(matchingControl.value)) {
        formGroup.controls['startDate'].setErrors({ eventValidator: true });
      } else {
        formGroup.controls['startDate'].setErrors(null);
      }
    }
  };
}
