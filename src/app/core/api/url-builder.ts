import { QueryStringParameters } from './query-string-parameters';

/**
 * UrlBuilder Class
 * Utility class for constructing URLs with optional query strings.
 */
export class UrlBuilder {
  /**
   * The constructed URL.
   * @type {string}
   * @public
   */
  public url: string;

  /**
   * QueryStringParameters instance for handling query strings.
   * @type {QueryStringParameters}
   * @public
   */
  public queryString: QueryStringParameters;

  constructor(
    private baseUrl: string,
    private action: string,
    queryString?: QueryStringParameters
  ) {
    /**
     * Construct the initial URL by joining the base URL and action.
     * @type {string}
     */
    this.url = [baseUrl, action].join('/');

    /**
     * Create a new instance of QueryStringParameters or use the provided one.
     * @type {QueryStringParameters}
     */
    this.queryString = queryString || new QueryStringParameters();
  }

  /**
   * Converts the UrlBuilder instance to a string representation.
   * @returns {string} The constructed URL with an optional query string.
   */
  public toString(): string {
    /**
     * Generate the query string.
     * @type {string}
     */
    const qs: string = this.queryString ? this.queryString.toString() : '';

    /**
     * Construct the final URL by appending the query string if present.
     * @type {string}
     */
    return qs ? `${this.url}?${qs}` : this.url;
  }
}
