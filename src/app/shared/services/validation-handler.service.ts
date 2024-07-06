import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
/** For viewing server validations errors and view it on the related fields. */
@Injectable({
  providedIn: 'root',
})
export class ValidationHandlerService {
  handlingValidationErrors(error: HttpErrorResponse, form: UntypedFormGroup) {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 422) {
        const validationErrors = error.error.errors;
        Object.keys(validationErrors).forEach(prop => {
          const formControl = form.get(prop);
          if (formControl) {
            formControl.setErrors({
              serverError: validationErrors[prop],
            });
          }
        });
      }
    }
  }
}
