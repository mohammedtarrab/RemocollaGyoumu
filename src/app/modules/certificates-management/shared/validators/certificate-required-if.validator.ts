import { UntypedFormGroup, Validators } from '@angular/forms';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';

export function RequiredIfValidator(conditionalControlName: string, controls: string[]) {
  return (formGroup: UntypedFormGroup) => {
    const conditionalControl = formGroup.controls[conditionalControlName];
    if (conditionalControl.value == true) {
      controls.forEach(name => {
        const control = formGroup.controls[name];
        control.addValidators([
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          control => FieldLengthValidator.maxNotRequired(control, 6),
        ]);
        // if (control.value) {
        //   if (typeof control.value == 'string' && control.value.trim() == '') {
        //     if (control.value.length > 6) control.setErrors({ required: true, maxLengthViolation: 6 });
        //     else control.setErrors({ required: true });
        //   } else {
        //     if (control.value.length > 6) control.setErrors({ maxLengthViolation: 6 });
        //     else control.setErrors(null);
        //   }
        // } else {
        //   control.setErrors({ required: true });
        // }
      });
    }
    if (conditionalControl.value == false) {
      controls.forEach(name => {
        const control = formGroup.controls[name];
        control.removeValidators([
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          control => FieldLengthValidator.maxNotRequired(control, 6),
        ]);

        // control.setErrors(null);
      });
    }
    // controls.forEach(name => {
    //   const control = formGroup.controls[name];
    //   control.reset();
    //   control.removeValidators([Validators.required, WhiteSpaceValidator.noWhiteSpace]);
    // });
    // if (control.value && !matchingControl.value) {
    //   matchingControl.setErrors({ required: true });
    //   matchingControl.markAsTouched();
    // }
    // if (matchingControl.value) {
    //   matchingControl.setErrors(null);
    // }
    // if (
    //   !control ||
    //   !matchingControl ||
    //   ((control.invalid || matchingControl.invalid) && !matchingControl.hasError(controlName))
    // ) {
    //   return;
    // }
    // const date = new Date(control.value);
    // const matchingDate = new Date(matchingControl.value);
    // if (date > matchingDate) {
    //   matchingControl.setErrors({ [errorMsg]: true });
    // } else {
    //   matchingControl.setErrors(null);
    // }
  };
}
