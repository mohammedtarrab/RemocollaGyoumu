import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
/**
 * Angular service for making HTTP requests using HttpClient module.
 */

@Injectable({
  providedIn: 'root',
})
export class ApiHttpService {
  constructor(private http: HttpClient) {}

  /**
   * Sends an HTTP GET request.
   * @param {string} url - The URL for the HTTP GET request.
   * @param {any} [options] - Optional parameters for the HTTP GET request.
   * @return {Observable<any>} An observable of the HTTP response data.
   */
  public get<T>(url: string, options?: any): Observable<any> {
    return this.http.get<T>(url, { ...options }) as Observable<any>;
  }

  /**
   * Sends an HTTP POST request.
   * @param {string} url - The URL for the HTTP POST request.
   * @param {any} data - The data to be sent in the POST request.
   * @param {any} [options] - Optional parameters for the HTTP POST request.
   * @return {Observable<any>} An observable of the HTTP response data.
   */
  public post(url: string, data: any, options?: any) {
    return this.http.post(url, data, { ...options }) as Observable<any>;
  }

  /**
   * Sends an HTTP PUT request.
   * @param {string} url - The URL for the HTTP PUT request.
   * @param {any} [data] - The data to be sent in the PUT request.
   * @param {any} [options] - Optional parameters for the HTTP PUT request.
   * @return {Observable<any>} An observable of the HTTP response data.
   */
  public put(url: string, data?: any, options?: any) {
    return this.http.put(url, data, { ...options }) as Observable<any>;
  }

  /**
   * Sends an HTTP PATCH request.
   * @param {string} url - The URL for the HTTP PATCH request.
   * @param {any} [data] - The data to be sent in the PATCH request.
   * @param {any} [options] - Optional parameters for the HTTP PATCH request.
   * @return {Observable<any>} An observable of the HTTP response data.
   */
  public patch(url: string, data?: any, options?: any) {
    return this.http.patch(url, data, { ...options }) as Observable<any>;
  }

  /**
   * Sends an HTTP DELETE request.
   * @param {string} url - The URL for the HTTP DELETE request.
   * @param {any} [options] - Optional parameters for the HTTP DELETE request.
   * @return {Observable<any>} An observable of the HTTP response data.
   */
  public delete(url: string, options?: any) {
    return this.http.delete(url, { ...options }) as Observable<any>;
  }
}
