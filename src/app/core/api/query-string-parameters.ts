/**
 * Utility class for building query strings.
 */
export class QueryStringParameters {
  /**
   * Array to store parameter-value pairs.
   * @type {string[]}
   */
  private paramsAndValues: string[];

  constructor() {
    this.paramsAndValues = [];
  }

  /**
   * Adds a parameter and its value to the array.
   * @param {string} key - The parameter key.
   * @param {Object} value - The parameter value.
   */
  public push(key: string, value: Object): void {
    value = encodeURIComponent(value.toString());
    this.paramsAndValues.push([key, value].join('='));
  }

  /**
   * Converts the array of parameter-value pairs to a query string.
   * @returns {string} The generated query string.
   */
  public toString = (): string => this.paramsAndValues.join('&');
}
