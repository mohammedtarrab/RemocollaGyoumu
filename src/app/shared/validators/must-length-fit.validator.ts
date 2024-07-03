export class FieldLengthValidator {
  /**
   * Validator that checks if the length of a string value is within the specified maximum value.
   *
   * @param {any} c - The control object.
   * @param {number} [maxValue] - The maximum allowed length.
   * @param {boolean} [required=true] - Flag indicating whether the control value is required.
   * @returns {null | { required: true } | { maxLengthViolation: number }} Null if validation passes, an error object otherwise.
   */
  static max(c: any, maxValue?: number, required: boolean = true) {
    if (c.value === undefined || c.value === null) return null;
    if (c.value === '' && required) return { required: true };
    if (!maxValue) return c.value.length > 20 ? { maxLengthViolation: 20 } : null;
    return c.value.length > maxValue ? { maxLengthViolation: maxValue } : null;
  }

  /**
   * Validator that checks if the length of a string value is within the specified minimum value.
   *
   * @param {any} c - The control object.
   * @param {number} [minValue] - The minimum allowed length.
   * @param {boolean} [required=true] - Flag indicating whether the control value is required.
   * @returns {null | { required: true } | { maxLengthViolation: number }} Null if validation passes, an error object otherwise.
   */
  static min(c: any, minValue?: number, required: boolean = true) {
    if (c.value === undefined || c.value === null || !minValue) return null;
    if (c.value === '' && required) return { required: true };
    return c.value.length < minValue ? { maxLengthViolation: minValue } : null;
  }

  /**
   * Validator that checks if a numeric value is less than or equal to the specified maximum number.
   *
   * @param {any} c - The control object.
   * @param {number} maxNumber - The maximum allowed number.
   * @returns {null | { maxNumberViolation: number }} Null if validation passes, an error object otherwise.
   */
  static maxNumber(c: any, maxNumber: number) {
    if (c.value > maxNumber) return { maxNumberViolation: maxNumber };
    return null;
  }

  /**
   * Validator that checks if the length of a numeric value (converted to a string) is within the specified maximum value.
   *
   * @param {any} c - The control object.
   * @param {number} [maxLength] - The maximum allowed length.
   * @returns {null | { maxLengthViolationDigits: number }} Null if validation passes, an error object otherwise.
   */
  static maxLengthNumber(c: any, maxLength) {
    if (c.value === undefined || c.value === null) return null;
    if (!maxLength) return c.value.length > 20 ? { maxLengthViolationDigits: 20 } : null;
    return c.value.length > maxLength ? { maxLengthViolationDigits: maxLength } : null;
  }

  /**
   * Validator that checks if the length of a string value is within the specified maximum value.
   * This validator doesn't consider the value as required.
   *
   * @param {any} c - The control object.
   * @param {number} [maxValue] - The maximum allowed length.
   * @returns {null | { maxLengthViolation: number }} Null if validation passes, an error object otherwise.
   */
  static maxNotRequired(c: any, maxValue?: number) {
    if (c.value === undefined || c.value === null) return null;
    if (!maxValue) return c.value.length > 20 ? { maxLengthViolation: 20 } : null;
    return c.value.length > maxValue ? { maxLengthViolation: maxValue } : null;
  }

  /**
   * Validator that checks if the length of a string value is equal to the specified length.
   *
   * @param {any} c - The control object.
   * @param {number} len - The required length.
   * @returns {null | { should_equal: number }} Null if validation passes, an error object otherwise.
   */
  static equal(c: any, len: number) {
    if (c.value === undefined || c.value === null) return null;
    if (typeof c.value !== 'string') return null;
    if (c.value.length !== len) return { should_equal: len };
    return null;
  }

  /**
   * Validator that checks if the length of a string value is equal to the specified length.
   *
   * @param {any} c - The control object.
   * @param {number} len - The required length.
   * @returns {null | { mustEqual: number }} Null if validation passes, an error object otherwise.
   */
  static equalChar(c: any, len: number) {
    if (c.value?.length !== len) return { mustEqual: len };
    return null;
  }
}
