import { Injectable } from '@angular/core';
import { saveAs } from 'file-saver';
import { Subscription } from 'rxjs';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

/**
 * Service providing utility methods related to the window, file handling, and API requests.
 *
 * @example
 * ```typescript
 * // In your component or service
 * windowService.exportExcelFile(response, 'exportedFile');
 * ```
 */
@Injectable({
  providedIn: 'root',
})
export class WindowService {
  /** A static subscription instance. */
  public static sub: Subscription;

  /** An array containing prefecture data. */
  prefectures = [];

  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}

  /**
   * Retrieves prefecture data from the API.
   */
  getPrefecture() {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'address/prefecture',
      (qs: QueryStringParameters) => {
        qs.push('page', 1);
        qs.push('limit', 200);
      }
    );

    this.apiHttpService.get(url, { headers: { skip: 'true' } }).subscribe(res => {
      this.prefectures = res.data;
    });
  }

  /**
   * Exports an Excel file and triggers the browser's file download.
   * @param {any} response - The API response containing the file data.
   * @param {string} filename - The desired filename for the exported file.
   */
  static exportExcelFile(response: any, filename?: string) {
    saveAs(response.body, filename + '.xlsx');
  }

  /**
   * Prints the content of a specific HTML element identified by its class name(optional).
   * @param {string} className - The class name of the HTML element to be printed.
   */
  static printPage(className?: string) {
    const w = window.open();
    w.document.write(document.querySelector('html').outerHTML);
    w.print();
  }

  /**
   * Prints the current page content.
   * @param {string} fileName - The desired filename for the printed page.
   */
  static print(fileName: string) {
    document.title = fileName;
    window.print();
    document.title = 'Gyoumu.Cloud';
  }

  /**
   * Downloads a file from the API by its ID and triggers the browser's file download.
   * @param {number} id - The ID of the file to be downloaded.
   * @param {string} filename - The desired filename for the downloaded file.
   */
  download(id: number, filename: string) {
    const x = this.apiEndpointsService.createUrlWithPathVariables('file', [id, 'download']);
    this.apiHttpService.get(x, { observe: 'response', responseType: 'blob' }).subscribe(res => {
      saveAs(res.body, filename);
    });
  }
}
