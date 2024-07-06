import { UntypedFormControl } from '@angular/forms';
/**
 * Japanese names characters validator.
 */
export class JapaneseNamesValidator {
  static nameKanjiValidator(c: UntypedFormControl) {
    if (c.value === undefined || c.value === null) return null;
    if (c.value === '') return { required: true };
    c.markAsTouched();
    return c.value.length > 20 ? { nameKanjiMax: true } : null;
  }

  static nameKatakanaValidator(c: UntypedFormControl) {
    if (c.value === undefined || c.value === null) return null;
    if (c.value === '') return { required: true };
    c.markAsTouched();
    return c.value.length > 8 ? { nameKatakanaMax: true } : null;
  }
}
