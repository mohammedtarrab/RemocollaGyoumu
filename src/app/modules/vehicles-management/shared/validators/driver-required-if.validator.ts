import { UntypedFormGroup, Validators } from '@angular/forms';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';

/**
 * this validator is responsible for enabling or disabling the controls if the conditionalControlName is true or false respectively
 */
export function DriverRequiredIfValidator(conditionalControlName: string, controlsName: string[]) {
  return (formGroup: UntypedFormGroup) => {
    const conditionalControl = formGroup.controls[conditionalControlName];
    controlsName.forEach(controlName => {
      const control = formGroup.controls[controlName];
      if (conditionalControl.value == 2) {
        control.addValidators([
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          control => FieldLengthValidator.maxNotRequired(control, 6),
        ]);
        control.enable({ onlySelf: true });
      }
      if (conditionalControl.value == 1) {
        control.removeValidators([
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          control => FieldLengthValidator.maxNotRequired(control, 6),
        ]);
        control.disable({ onlySelf: true });
      }
      control.updateValueAndValidity({ onlySelf: true });
    });
  };
}
