import { inject } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

export function certificateNumberValidatorService(): AsyncValidatorFn {
  return (control: AbstractControl): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> => {
    const certificateNumber = control.value;
    const apiEndpointsService = inject(ApiEndpointsService);
    const apiHttpService = inject(ApiHttpService);
    const url = apiEndpointsService.createUrlWithPathVariables('certificates-management', [
      'assign-certificates',
      'check-certificate-number',
    ]);
    return apiHttpService.post(url, { certificateNumber: certificateNumber }).pipe(
      map(response => {
        return response?.valid ? null : { emailInvalid: true };
      }),
      catchError(error => {
        return error;
      })
    );
  };
}
