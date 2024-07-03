import { FormGroup } from '@angular/forms';
/** Not implemented */
export function rolesValidator(controlName: string) {
  return (formGroup: FormGroup) => {
    const control = formGroup.controls[controlName];
    if (control.value.length === 0) {
      control.setErrors({ atLeast: true });
    } else {
      control.setErrors(null);
    }
  };
}
