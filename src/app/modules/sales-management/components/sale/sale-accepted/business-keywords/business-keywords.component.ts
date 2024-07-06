import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { Component, Input } from '@angular/core';
import { AbstractControl, FormArray, FormControl } from '@angular/forms';
import { MatChipInputEvent } from '@angular/material/chips';
import { SalesManagementService } from 'src/app/modules/sales-management/services/sales-management.service';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
/**
 * Component for managing business keywords using Angular Material chips.
 */
@Component({
  selector: 'm34-business-keywords',
  templateUrl: './business-keywords.component.html',
  styleUrls: ['./business-keywords.component.scss'],
})
export class BusinessKeywordsComponent {
  @Input('accessTranslation') accessTranslation: string;
  @Input('businessKeywordFormArray') formArray;
  @Input('businessKeywordDeleteArray') deleteArray;

  /**
   * Separator key codes for Angular Material chips.
   */
  readonly separatorKeysCodes = [ENTER, COMMA] as const;

  /**
   * FormControl for the business keyword input.
   */
  bDControl: FormControl;

  /**
   * FormControl for managing form control state.
   */
  formC: FormControl;

  /**
   * Flag indicating whether there is an error in the form.
   */
  isError;

  /**
   * Status of the business keyword FormControl ('VALID' or 'INVALID').
   */
  status: 'VALID' | 'INVALID' = 'VALID';

  constructor(private salesManagementService: SalesManagementService) {
    this.bDControl = new FormControl(null, [control => FieldLengthValidator.maxNotRequired(control, 50)]);
    this.formC = new FormControl(null);
    this.bDControl.statusChanges.subscribe(res => {
      if (this.status == 'VALID' && res == 'INVALID') {
        this.formC.setErrors({ required: true });
        this.status = 'INVALID';
      } else if (this.status == 'INVALID' && res == 'VALID') {
        this.formC.setErrors(null);
        this.status = 'VALID';
      }
    });
  }

  /**
   * Event handler for adding a business keyword using the Angular Material chip input.
   * Adds a new business keyword to the form array.
   * @param {MatChipInputEvent} event - The chip input event.
   */
  add(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();

    if (value && this.bDControl.valid) {
      const newBusinessKeyword = this.salesManagementService.buildBusinessKeywordFormGroup();
      newBusinessKeyword.patchValue({ name: value });
      this.formArray.push(newBusinessKeyword);
      this.bDControl.reset();
    }
    if (value == '') {
      this.bDControl.reset();
    }
  }

  /**
   * Deletes a business keyword from the form array and adds its ID to the delete array.
   * @param {number} index - The index of the business keyword in the form array.
   * @param {any} id - The ID of the business keyword.
   */
  deleteKeyword(index, id): void {
    this.getFormArray().removeAt(index);
    if (id) {
      this.deleteArray.value.push(id);
    }
  }

  /**
   * Gets the form array for business keywords.
   * @returns {FormArray} - The form array for business keywords.
   */
  getFormArray(): FormArray {
    return this.formArray as FormArray;
  }

  /**
   * Gets the form array controls for business keywords.
   * @returns {AbstractControl[]} - The form array controls for business keywords.
   */
  getFormArrayControls(): AbstractControl[] {
    return (this.formArray as FormArray).controls;
  }
}
