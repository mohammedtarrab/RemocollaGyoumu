import { Component } from '@angular/core';
import {
  AbstractControlOptions,
  UntypedFormArray,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EmployeeManagementService } from 'src/app/modules/employee-profile-management/shared/services/employee-profile.service';
import { EditModeHandlingService } from 'src/app/shared/services/edit-mode-handling.service';
import { EmployeeListener } from '../../employee-listener';
import { TranslateService } from '@ngx-translate/core';
import { MustGreat } from 'src/app/shared/validators/date.validator';
import { ActivatedRoute } from '@angular/router';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { ResignDialog } from '../dialogs/resign/resign.dialog';
import { LeaveDialog } from '../dialogs/leave/leave.dialog';
import { EmployeePersonalService } from '../../employee-personal.service';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { ValidationHandlerService } from 'src/app/shared/services/validation-handler.service';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { joinMustSmaller } from './validators/join-date.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { NumberValidator } from 'src/app/shared/validators/must-number';
/**  Component for editing information section in employee details. */

@Component({
  selector: 'epm-edit-info-section',
  templateUrl: './info.edit.component.html',
  styleUrls: ['./info.edit.component.scss'],
})
export class InfoEditComponent extends EmployeeListener {
  public accessTranslation =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.profile-info';
  infoForm: UntypedFormGroup;

  constructor(
    public personalService: EmployeePersonalService,
    public employeeProfileChild: EmployeeManagementService,
    private fb: UntypedFormBuilder,
    private dialog: DialogService,
    private notifierChild: notifierService,
    private validationHandlerService: ValidationHandlerService,
    private authService: AuthenticationService,
    editTriggerChild: EditModeHandlingService,
    translateChild: TranslateService,
    route: ActivatedRoute
  ) {
    super(notifierChild, employeeProfileChild, editTriggerChild, translateChild, route);

    this.infoForm = this.fb.group(
      {
        office: ['', [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.max]],
        gender: [1, [Validators.required]],
        date_of_birth: this.dateControl(),
        joining_date: this.dateControl(),
        resigned_date: this.compareJoining(),
        start: this.compareJoining(),
        end: this.compareJoining(),
        employee_state: [''],
        company_email_address: ['', [Validators.email, WhiteSpaceValidator.noWhiteSpace]],
        personal_email_address: [
          '',
          [Validators.email, WhiteSpaceValidator.noWhiteSpace, c => FieldLengthValidator.maxNotRequired(c, 50)],
        ],
        personal_phone_number: ['', [c => FieldLengthValidator.maxNotRequired(c, 20)]],
        company_phone_number: ['', [c => FieldLengthValidator.maxNotRequired(c, 20)]],
        addresses: fb.array([]),
        blood_group: [],
        rh_factor: [],
        my_number: [
          '',
          [NumberValidator.onlyNumbers, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.maxNotRequired],
        ],
        emergency_contact: ['', [WhiteSpaceValidator.noWhiteSpace, c => FieldLengthValidator.maxNotRequired(c, 100)]],
        emergency_contact_relationship: [
          '',
          [WhiteSpaceValidator.noWhiteSpace, c => FieldLengthValidator.maxNotRequired(c, 100)],
        ],
        image: ['', [Validators.required]],
      },
      /** Date validator between Date of birth and joining date */
      {
        validators: [MustGreat('date_of_birth', 'joining_date'), joinMustSmaller],
      } as AbstractControlOptions
    );
    let addresses = this.getAddresses();
    let originAddresses = this.employeeDetails?.data?.personalDetail?.addresses || [];
    originAddresses.forEach(origin => {
      let formGroup = this.getAddressForm();
      formGroup.patchValue(origin);
      addresses.push(formGroup);
    });

    if (this.employeeDetails?.data?.personalDetail?.gender) {
      this.infoForm.patchValue({
        ...this.employeeDetails?.data?.personalDetail,
        employee_state: this.getData().employee_state,
      });
    } else {
      this.infoForm.patchValue({
        ...this.employeeDetails?.data.personalDetail,
        gender: 2,
      });
    }
  }

  /**
   * Gets the addresses form array from the infoForm.
   * @return {UntypedFormArray} - The addresses form array.
   */
  getAddresses() {
    return this.infoForm.get('addresses') as UntypedFormArray;
  }

  /**
   * Gets the label of an address.
   * @param {UntypedFormGroup} address - The address form group.
   * @return {any} - The label of the address.
   */
  getAddressesLabel(address) {
    return address.get('label')?.value;
  }

  /**
   * Gets the controls of the addresses form array.
   * @return {UntypedFormGroup[]} - The controls of the addresses form array.
   */
  getAddressesControls() {
    return (this.infoForm.get('addresses') as UntypedFormArray).controls as UntypedFormGroup[];
  }

  /**
   * Gets a new address form group.
   * @return {UntypedFormGroup} - A new address form group.
   */
  getAddressForm() {
    return this.fb.group({
      id: [''],
      zip_code: ['', [FieldLengthValidator.maxNotRequired]],
      prefecture: ['', []],
      city: ['', []],
      town_building_number: ['', [c => FieldLengthValidator.maxNotRequired(c, 100)]],
      landline_number: [null, [FieldLengthValidator.maxNotRequired]],
      type: [],
      label: [],
    });
  }

  /**
   * Gets the years of service with translation.
   * @return {string} - The years of service with translation.
   */
  getYearsService() {
    if (typeof this.getData()?.years_of_service === 'number')
      return this.getData()?.years_of_service + this.translateService.instant('date-picker.year-in-select');
    else return '';
  }

  getDateControl(field: string) {
    return this.infoForm.get(field) as UntypedFormGroup;
  }

  /**
   * Creates a date control form group.
   * @return {UntypedFormGroup} - The date control form group.
   */
  dateControl() {
    return this.fb.group({
      year: ['', [Validators.required]],
      month: ['', [Validators.required]],
      day: ['', [Validators.required]],
    });
  }

  /**
   * Gets a form control from the infoForm.
   * @param {string} field - The field name.
   * @return {any} - The form control.
   */
  getControl(field: string) {
    return this.infoForm.get(field);
  }

  /**
   * Gets the data from the employee details.
   * @return {any} - The data from the employee details.
   */
  getData() {
    return this.employeeDetails?.data?.personalDetail;
  }

  /**
   * Gets the details from the employee details.
   * @return {any} - The details from the employee details.
   */
  getDetails() {
    return this.employeeDetails?.data;
  }

  /**
   * Applies the edits made in the information form after applying some validation.
   */
  applyEdit(): void {
    // Check if the form is invalid
    if (this.infoForm.invalid) {
      // Mark all form controls as touched to display validation errors
      this.infoForm.markAllAsTouched();
      return;
    }

    // Create a FormData object to send to the server
    const formData = new FormData();

    // Process and append addresses to the FormData
    const addresses = JSON.parse(JSON.stringify(this.infoForm.value.addresses)) || [];
    addresses.forEach(address => {
      // Remove unnecessary properties before POST data to server
      address.label = undefined;
      address.id = undefined;
    });
    formData.append('addresses', JSON.stringify(addresses));

    // Append other form data to the FormData
    for (let x of Object.keys(this.infoForm.value)) {
      let value = this.infoForm.value[x];

      if (value instanceof Object && x == 'addresses') {
        formData.append('addresses', JSON.stringify(addresses));
      } else if (value instanceof Object && x !== 'image') {
        for (let y of Object.keys(value)) {
          if (value[y]) formData.append(`${x}[${y}]`, value[y]);
        }
      } else if (value || typeof value === 'number' || value === '0') {
        formData.append(x, this.infoForm.value[x]);
      }
    }

    // Send the FormData to the server using editPersonalCard method
    this.personalService.editPersonalCard(formData, this.currentEmpId, this.getData().id).subscribe({
      next: person => {
        // Update employee details with new personal details
        if (this.employeeDetails.data.personalDetail) {
          this.employeeDetails.data.personalDetail = person.data;
          this.employeeDetails.data.personalDetail.addresses = this.infoForm.get('addresses').value || [];
          this.employeeProfileChild.employeeDetails.next(this.employeeDetails);

          // Update user image if the edited profile belongs to the current user
          if (this.employeeDetails.data.userId === this.authService.user?.getValue()?.id) {
            this.authService.updateImage(this.employeeDetails.data.personalDetail.image);
          }
        }

        // Close the edit mode
        this.closeEditMode();
      },
      error: error => {
        // Handle validation errors
        this.validationHandlerService.handlingValidationErrors(error, this.infoForm);
      },
    });
  }

  /**
   * Initiates the resign dialog if the employee has a valid joining date.
   * If the joining date is available, opens the resign dialog to process the resignation.
   * Otherwise, displays a warning notification indicating the inability to proceed with the resignation.
   */
  resign(): void {
    let joining_birth = this.getData()?.joining_date;

    if (joining_birth && joining_birth.year) {
      this.dialog.openDialog(ResignDialog, {
        height: '256px',
        width: '400px',
        data: {
          person: this.employeeDetails?.data.personalInfo,
          epm_id: this.getData()?.id,
          infoForm: this.infoForm,
        },
      });
    } else {
      this.notifierChild.showNotification(this.translateService.instant('notification.prevent-edit'), 'warning');
    }
  }

  /**
   * Initiates the leave dialog if the employee has a valid joining date and is not already marked as 'Retired'.
   * If the joining date is available and the employee state is not 'Retired', opens the leave dialog
   * to process the leave request. Otherwise, displays a warning notification indicating the inability to proceed with the leave.
   */
  leave() {
    let joining_date = this.getData()?.joining_date;
    let details = this.getDetails()?.employee_state;
    if (details === 3) {
      this.notifierChild.showNotification(this.translateService.instant('notification.prevent-leave'), 'warning');
      return;
    }
    if (joining_date && joining_date.year) {
      this.dialog.openDialog(LeaveDialog, {
        width: '475px',
        height: '342px',
        data: {
          person: this.employeeDetails?.data.personalInfo,
          epm_id: this.currentEmpId,
          infoForm: this.infoForm,
        },
      });
    } else if (!joining_date || !joining_date?.year) {
      this.notifierChild.showNotification(this.translateService.instant('notification.prevent-edit'), 'warning');
    }
  }

  /**
   * Sets the employee state to 'Employed' and resets the start, end, and resigned date controls.
   */
  employed() {
    this.getControl('employee_state').setValue(1);
    this.getControl('start').reset();
    this.getControl('end').reset();
    this.getControl('resigned_date').reset();
  }

  /**
   * Creates a form group representing the comparison of joining date.
   * Used for validations where the end date should be after the joining date.
   * @return {UntypedFormGroup} A form group with 'year', 'month', and 'day' controls.
   */
  compareJoining() {
    return this.fb.group({
      year: [''],
      month: [''],
      day: [''],
    });
  }

  /**
   * Gets the current employee state.
   * @return {number} The current employee state.
   */
  getState() {
    return this.getControl('employee_state').value;
  }

  /**
   * Gets the personal details of the employee.
   * @return {Object | null} The personal details of the employee if available, otherwise null.
   */
  getInfo() {
    return this.employeeDetails?.data?.personalDetail;
  }
}
