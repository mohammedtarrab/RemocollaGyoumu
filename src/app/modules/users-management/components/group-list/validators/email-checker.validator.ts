import { inject } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
/**
 * Asynchronous validator function for checking the validity of an email address.
 *
 * This validator uses an HTTP POST request to the specified API endpoint to check whether the provided
 * email address is valid or not. It returns a ValidationErrors object or null based on the response.
 *
 * @param {number} userId The user ID to be used in the validation check.
 * @param {number} [empId] Optional employee ID to be used in the validation check.
 * @returns {AsyncValidatorFn} Asynchronous validator function for email validation.
 */
export function emailValidatorService(userId: number, empId?: number): AsyncValidatorFn {
  /**
   * Asynchronous validator function.
   *
   * @param {AbstractControl} control The form control being validated.
   * @returns {Observable<ValidationErrors | null>} Observable that emits ValidationErrors or null.
   */
  return (control: AbstractControl): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> => {
    const email = control.value;

    // Injecting required Angular services
    const apiEndpointsService = inject(ApiEndpointsService);
    const apiHttpService = inject(ApiHttpService);

    // Creating the URL for the email validation endpoint
    const url = apiEndpointsService.createUrl('check-email');

    // Making an HTTP POST request to check the email validity
    return apiHttpService.post(url, { email }).pipe(
      map(response => {
        // Returning null if the email is valid, otherwise, returning a ValidationErrors object
        return response.valid ? null : { emailInvalid: true };
      }),
      catchError(error => {
        // Handling errors and returning them
        return error;
      })
    );
  };
}
