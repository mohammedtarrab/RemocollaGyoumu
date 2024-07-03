import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { QueryStringParameters } from '../api/query-string-parameters';
import { UrlBuilder } from '../api/url-builder';
/**
 * Angular service for managing API endpoints and creating URLs with optional query parameters and path variables.
 */
@Injectable({
  providedIn: 'root',
})
export class ApiEndpointsService {
  /** The base API URL obtained from the environment. */
  private apiUrl = environment.apiURL;

  constructor() {}

  /**
   * Creates a URL for the specified API action.
   * @param {string} action - The API action for which the URL is created.
   * @return {string} The constructed URL.
   */
  createUrl(action: string): string {
    const urlBuilder: UrlBuilder = new UrlBuilder(this.apiUrl, action);
    return urlBuilder.toString();
  }

  /**
   * Creates a URL for the specified API action with optional query parameters.
   * @param {string} action - The API action for which the URL is created.
   * @param {Function} queryStringHandler - A function to handle additional query string parameters.
   * @return {string} The constructed URL with query parameters.
   */
  createUrlWithQueryParameters(
    action: string,
    queryStringHandler?: (queryStringParameters: QueryStringParameters) => void
  ): string {
    const urlBuilder: UrlBuilder = new UrlBuilder(this.apiUrl, action);
    // Push extra query string params
    if (queryStringHandler) queryStringHandler(urlBuilder.queryString);
    return urlBuilder.toString();
  }

  /**
   * Creates a URL for the specified API action with path variables.
   * @param {string} action - The API action for which the URL is created.
   * @param {any[]} pathVariables - An array of path variables to be included in the URL.
   * @return {string} The constructed URL with path variables.
   */ createUrlWithPathVariables(action: string, pathVariables: any[] = []): string {
    let encodedPathVariablesUrl: string = '';
    // Push extra path variables
    for (const pathVariable of pathVariables)
      if (pathVariable !== null) encodedPathVariablesUrl += `/${encodeURIComponent(pathVariable.toString())}`;
    const urlBuilder: UrlBuilder = new UrlBuilder(this.apiUrl, `${action}${encodedPathVariablesUrl}`);
    return urlBuilder.toString();
  }
}
