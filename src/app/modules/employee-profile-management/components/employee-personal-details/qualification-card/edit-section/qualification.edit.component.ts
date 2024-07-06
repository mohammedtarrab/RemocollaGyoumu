import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import {
  AbstractControlOptions,
  UntypedFormArray,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EmployeeManagementService } from 'src/app/modules/employee-profile-management/shared/services/employee-profile.service';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { EditModeHandlingService } from 'src/app/shared/services/edit-mode-handling.service';
import { BirthDate, FullOrNullDateWithDays, MustGreat } from 'src/app/shared/validators/date.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { EmployeeListener } from '../../employee-listener';
import { EmployeePersonalService } from '../../employee-personal.service';
import { Qualification } from '../qualification.interface';
import { NumberValidator } from 'src/app/shared/validators/must-number';
/**
 * Component for editing the Qualification section in the employee details page.
 */
@Component({
  selector: 'epm-edit-qualification-section',
  templateUrl: './qualification.edit.component.html',
  styleUrls: ['./qualification.edit.component.scss'],
})
export class QualificationEditComponent extends EmployeeListener {
  /**
   * Reference to the qualification container element.
   * @type {ElementRef}
   */
  @ViewChild('epmQualification') qualificationContainer: ElementRef;
  public qualificationForm: UntypedFormGroup;
  public cardName = 'qualification';
  public accessTranslation =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.' + this.cardName;
  /**
   * Number of qualifications.
   * @type {number}
   */
  public length = 0;
  /**
   * Definition of columns for qualification card.
   * @type {Object[]}
   */
  public ColumnDef = [
    {
      control: 'title',
      field: 'title',
      type: 'input',
      isNumber: false,
      tooltipContent: 'tooltip.enter-qualification-title',
    },
    { control: 'acquisition_date', field: 'acquisition-date', type: 'date', hasDay: true },
    {
      field: 'qualification-number',
      control: 'qualification_number',
      type: 'input',
      isNumber: true,
      tooltipContent: 'tooltip.enter-qualification-number',
    },
    { field: 'renewal-date', control: 'renewal_date', type: 'date', hasDay: true },
  ];

  constructor(
    private empPersonalService: EmployeePersonalService,
    private employeeChild: EmployeeManagementService,
    public editTriggerChild: EditModeHandlingService,
    public translateServiceChild: TranslateService,
    private fb: UntypedFormBuilder,
    private detect: ChangeDetectorRef,
    routChild: ActivatedRoute,
    notifierChild: notifierService
  ) {
    super(notifierChild, employeeChild, editTriggerChild, translateServiceChild, routChild);
    this.qualificationForm = fb.group({
      qualifications: fb.array([]),
    });
    let qualifications = this.getData() || [];
    this.length = qualifications.length;
    // Patching existing qualifications
    for (let i = 0; i < qualifications.length; i++) {
      this.patchQualification(qualifications[i]);
    }
  }

  /**
   * Retrieves the qualification data.
   * @return {Qualification[]} The qualification information.
   */
  getData() {
    return this.employeeDetails?.data.qualification;
  }

  /**
   * Creates a new qualification form group.
   * @return {UntypedFormGroup} The new qualification form group.
   */
  newQualification() {
    const qualification = this.fb.group(
      {
        id: [null],
        title: ['', [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.max]],
        acquisition_date: this.dateControl(),
        qualification_number: [
          null,
          [WhiteSpaceValidator.noWhiteSpace, NumberValidator.onlyNumbers, FieldLengthValidator.maxNotRequired],
        ],
        renewal_date: this.fb.group(
          {
            year: ['', []],
            month: ['', []],
            day: ['', []],
          },
          {
            validators: [BirthDate(this.getDetail(), true), FullOrNullDateWithDays()],
          } as AbstractControlOptions
        ),
      },
      {
        validator: MustGreat('acquisition_date', 'renewal_date'),
      } as AbstractControlOptions
    );
    return qualification;
  }

  /**
   * Retrieves the controls of the qualifications form array.
   * @return {UntypedFormArray} The controls of the qualifications form array.
   */
  getQualificationsControls() {
    return (this.qualificationForm.get('qualifications') as UntypedFormArray).controls;
  }

  /**
   * Retrieves the qualifications form array.
   * @return {UntypedFormArray} The qualifications form array.
   */
  getQualifications() {
    return this.qualificationForm.get('qualifications') as UntypedFormArray;
  }

  /**
   * Adds a new qualification to the form array then scroll to bottom.
   */
  addQualification() {
    this.length++;
    const qualifications = this.getQualifications();
    const qualification = this.newQualification();
    qualifications.push(qualification);
    this.detect.detectChanges();
    this.scrollToBottom(this.qualificationContainer);
  }

  /**
   * Creates a date form group for a qualification.
   * @return {UntypedFormGroup} The date form group.
   */
  dateControl() {
    return this.fb.group(
      {
        year: ['', [Validators.required]],
        month: ['', [Validators.required]],
        day: ['', [Validators.required]],
      },
      {
        validators: [BirthDate(this.getDetail()), FullOrNullDateWithDays()],
      } as AbstractControlOptions
    );
  }

  /**
   * Retrieves the date control for a qualification at a specific index and field.
   * @param {number} index - The index of the qualification.
   * @param {string} field - The field of the date control.
   * @return {UntypedFormGroup} The date control form group.
   */
  getDateControl(index: number, field: string) {
    return ((this.qualificationForm.get('qualifications') as UntypedFormArray).controls[index] as UntypedFormGroup).get(
      field
    ) as UntypedFormGroup;
  }

  /**
   * Patches a qualification to the form array after fetching data.
   * @param {Qualification} qualificationValue - The qualification data to be patched.
   */
  patchQualification(qualificationValue: Qualification) {
    const qualifications = this.getQualifications();
    const qualification = this.newQualification();
    qualification.patchValue(qualificationValue);
    qualifications.push(qualification);
  }

  /**
   * Submits the edited qualification information.
   */
  editForm() {
    if (this.qualificationForm.valid && this.getQualifications().length > 0) {
      this.empPersonalService.editQualification(this.qualificationForm.value, this.currentEmpId).subscribe(res => {
        this.employeeDetails.data.qualification = res.data;
        this.employeeChild.employeeDetails.next(this.employeeDetails);
        this.closeEditMode();
      });
    }
  }
}
