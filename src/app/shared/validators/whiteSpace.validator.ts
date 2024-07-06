import { AbstractControl, ValidationErrors, Validators } from '@angular/forms';
/** Checks if there are a white spaces in the provided control value */
export class WhiteSpaceValidator {
  static noWhiteSpace(control: AbstractControl): ValidationErrors | null {
    const value: string = control.value;
    const hasRq = control.hasValidator(Validators.required);
    if (typeof value !== 'string') return null;
    else if (value.trim() === '') return hasRq ? { required: true } : null;
    return null;
  }
}
