import { UntypedFormControl } from '@angular/forms';
/** Email pattern validator */
export function emailValidator(c: UntypedFormControl) {
  if (c.value === undefined || c.value === null) return null;
  if (c.value === '') return null;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return c.value.match(emailPattern) ? null : { email: true };
}
