import { Component } from '@angular/core';
import { AbstractControlOptions, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EmployeeManagementService } from 'src/app/modules/employee-profile-management/shared/services/employee-profile.service';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { EditModeHandlingService } from 'src/app/shared/services/edit-mode-handling.service';
import { BirthDate, FullOrNullDateWithDays } from 'src/app/shared/validators/date.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { EmployeeListener } from '../../employee-listener';
import { EmployeePersonalService } from '../../employee-personal.service';
/**
 * Component representing the Edit Social Section in the employee details page.
 */
@Component({
  selector: 'epm-edit-social-section',
  templateUrl: './social.edit.component.html',
  styleUrls: ['./social.edit.component.scss'],
})
export class SocialEditComponent extends EmployeeListener {
  public accessTranslation = availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeInsuranceLedger;
  public socialForm: UntypedFormGroup;
  constructor(
    public translateServiceChild: TranslateService,
    private fb: UntypedFormBuilder,
    private employeeService: EmployeeManagementService,
    private employeeDetailsService: EmployeePersonalService,
    editTriggerChild: EditModeHandlingService,
    route: ActivatedRoute,
    notifierChild: notifierService
  ) {
    super(notifierChild, employeeService, editTriggerChild, translateServiceChild, route); // c => FieldLengthValidator.equal(c, 7)
    this.socialForm = fb.group({
      health_insurance_public_welfare_enrollment_date: this.dateControl(false, true),
      company_no: ['', [Validators.pattern(/^[0-9]\d*$/), c => FieldLengthValidator.maxNotRequired(c, 7)]],
      personal_no: ['', [Validators.pattern(/^[0-9]\d*$/), c => FieldLengthValidator.maxNotRequired(c, 5)]],
      public_welfare_number1: [
        { value: '', disabled: !this.employeeDetails?.data?.insurance?.has_public_insurance },
        [Validators.pattern(/^[0-9]\d*$/), c => FieldLengthValidator.maxNotRequired(c, 4)],
      ],
      public_welfare_number2: [
        { value: '', disabled: !this.employeeDetails?.data?.insurance?.has_public_insurance },
        [Validators.pattern(/^[0-9]\d*$/), c => FieldLengthValidator.maxNotRequired(c, 6)],
      ],
      employment_insurance_enrollment_date: this.dateControl(false),
      employment_insurance_number1: [
        { value: '', disabled: !this.employeeDetails?.data?.insurance?.has_employment_insurance },
        [Validators.pattern(/^[0-9]\d*$/), c => FieldLengthValidator.maxNotRequired(c, 4)],
      ],
      employment_insurance_number2: [
        { value: '', disabled: !this.employeeDetails?.data?.insurance?.has_employment_insurance },
        [Validators.pattern(/^[0-9]\d*$/), c => FieldLengthValidator.maxNotRequired(c, 6)],
      ],
      employment_insurance_number3: [
        { value: '', disabled: !this.employeeDetails?.data?.insurance?.has_employment_insurance },

        [Validators.pattern(/^[0-9]\d*$/), c => FieldLengthValidator.maxNotRequired(c, 1)],
      ],
      defined_contribution_enrollment_date: this.dateControl(false, true),
      defined_contribution_number: [
        '',
        [
          Validators.pattern(/^[0-9]\d*$/),
          c => {
            return FieldLengthValidator.maxNotRequired(c, 10);
          },
        ],
      ],
      has_employment_insurance: [false],
      has_public_insurance: [false],
    });
    this.socialForm.patchValue(this.employeeDetails?.data?.insurance);
  }

  /**
   * Creates a date form group for the specified field.
   * @param {boolean} required - Indicates if the date is required.
   * @param {boolean} employment - Indicates if the date is for employment.
   * @return {UntypedFormGroup} The date form group.
   */
  dateControl(required: boolean = true, employment?: boolean) {
    if (required) {
      return this.fb.group(
        {
          year: ['', [Validators.required]],
          month: ['', [Validators.required]],
          day: ['', [Validators.required]],
        },
        {
          validator: BirthDate(this.getDetail()),
        } as AbstractControlOptions
      );
    } else {
      if (employment) {
        return this.fb.group(
          {
            year: ['', []],
            month: ['', []],
            day: ['', []],
          },
          {
            validators: [BirthDate(this.getDetail(), true), FullOrNullDateWithDays()],
          } as AbstractControlOptions
        );
      } else {
        return this.fb.group(
          {
            year: [{ value: '', disabled: !this.employeeDetails?.data?.insurance?.has_employment_insurance }, []],
            month: [{ value: '', disabled: !this.employeeDetails?.data?.insurance?.has_employment_insurance }, []],
            day: [{ value: '', disabled: !this.employeeDetails?.data?.insurance?.has_employment_insurance }, []],
          },
          {
            validators: [BirthDate(this.getDetail(), true), FullOrNullDateWithDays()],
          } as AbstractControlOptions
        );
      }
    }
  }

  /**
   * Disables or enables public welfare fields based on the slide-toggle state.
   * @param {any} event - The event object from the slide-toggle.
   */
  disablePublic(event) {
    if (event.checked) {
      this.getControl('public_welfare_number1').enable();
      this.getControl('public_welfare_number2').enable();
    } else {
      this.getControl('public_welfare_number1').disable();
      this.getControl('public_welfare_number2').disable();
    }
  }

  /**
   * Disables or enables employment insurance fields based on the slide-toggle state.
   * @param {any} event - The event object from the slide-toggle.
   */
  disableEmployment(event) {
    if (event.checked) {
      this.getControl('employment_insurance_number1').enable();
      this.getControl('employment_insurance_number2').enable();
      this.getControl('employment_insurance_number3').enable();
      this.getControl('employment_insurance_enrollment_date').enable();
    } else {
      this.getControl('employment_insurance_number1').disable();
      this.getControl('employment_insurance_number2').disable();
      this.getControl('employment_insurance_number3').disable();
      this.getControl('employment_insurance_enrollment_date').disable();
    }
  }

  /**
   * Retrieves the data associated with social insurance.
   * @return {any} The data related to social insurance.
   */
  getData() {
    return this.employeeDetails?.data.insurance;
  }

  /**
   * Edits the social information on server.
   */
  editSocial() {
    if (this.socialForm.valid && this.fullDate()) {
      let form = { ...this.socialForm.value };
      if (!form.defined_contribution_enrollment_date.year) delete form.defined_contribution_enrollment_date;
      this.employeeDetailsService.editSocial(form, this.currentEmpId).subscribe(res => {
        this.employeeDetails.data.insurance = res.data;
        this.employeeService.employeeDetails.next(this.employeeDetails);
        this.closeEditMode();
      });
    } else {
      this.socialForm.markAllAsTouched();
    }
  }

  /**
   * Checks if the defined contribution date is fully filled.
   * @return {boolean} True if the date is fully filled, otherwise false.
   */
  fullDate() {
    let fillAttr = 0;
    let date = this.getControl('defined_contribution_enrollment_date').value;
    for (let i in date) {
      if (date[i]) fillAttr++;
    }
    if (fillAttr < 3 && fillAttr > 0) {
      setTimeout(() => {
        this.getControl('defined_contribution_enrollment_date').setErrors({ full_date: true });
      }, 30);
      this.getControl('defined_contribution_enrollment_date').updateValueAndValidity();
      return false;
    }
    return true;
  }

  /**
   * Retrieves the form control for the specified field.
   * @param {string} field - The field name.
   * @return {any} The form control.
   */
  getControl(field: string) {
    return this.socialForm.get(field);
  }

  /**
   * Retrieves the date control for the specified field.
   * @param {string} field - The field name.
   * @return {UntypedFormGroup} The date form group.
   */
  getDateControl(field: string) {
    return this.socialForm.get(field) as UntypedFormGroup;
  }
}
