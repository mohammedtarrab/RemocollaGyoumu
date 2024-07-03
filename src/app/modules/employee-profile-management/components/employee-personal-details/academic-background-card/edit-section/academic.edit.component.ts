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
import { BirthDate } from 'src/app/shared/validators/date.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { EmployeeListener } from '../../employee-listener';
import { EmployeePersonalService } from '../../employee-personal.service';
import { AcademicBack } from '../academic-background.interface';

/** Component responsible for the edit mode of the Academic background table */
@Component({
  selector: 'epm-edit-academic-section',
  templateUrl: './academic.edit.component.html',
  styleUrls: ['./academic.edit.component.scss'],
})
export class AcademicEditComponent extends EmployeeListener {
  @ViewChild('epmAcademic') private academicContainer: ElementRef;
  public academicForm: UntypedFormGroup;
  public cardName = 'academic-background';
  public accessTranslation =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.' + this.cardName;
  public length = 0;
  constructor(
    private empPersonalService: EmployeePersonalService,
    private employeeChild: EmployeeManagementService,
    public editTriggerChild: EditModeHandlingService,
    public translateServiceChild: TranslateService,
    private routChild: ActivatedRoute,
    private fb: UntypedFormBuilder,
    private detect: ChangeDetectorRef,
    private notifierChild: notifierService
  ) {
    super(notifierChild, employeeChild, editTriggerChild, translateServiceChild, routChild);
    this.academicForm = fb.group({
      academicBackgrounds: fb.array([]),
    });
    let academics = this.getData() || [];
    this.length = academics.length;
    for (let i = 0; i < academics.length; i++) {
      this.patchAcademic(academics[i]);
    }
  }

  /** Getter for Academic Background */
  getData() {
    return this.employeeDetails?.data.academicBackground;
  }

  /** Getter for Academic Background Controls */
  getAcademicControls() {
    return (this.academicForm.get('academicBackgrounds') as UntypedFormArray).controls;
  }

  /** Getter for Academic Background Form Array */
  getAcademic() {
    return this.academicForm.get('academicBackgrounds') as UntypedFormArray;
  }

  /** Getter for displaying provided control value for view it in table rows */
  getControl(index: number, filed: string) {
    return ((this.academicForm.get('academicBackgrounds') as UntypedFormArray).controls[index] as UntypedFormGroup).get(
      filed
    ) as UntypedFormGroup;
  }

  /** Getter for a Date FormGroup (Year - Month - Day) with shared validator used to validate the `Birth date` with the `Graduation date` */
  DateControl() {
    return this.fb.group(
      {
        year: ['', [Validators.required]],
        month: ['', [Validators.required]],
        day: ['', [Validators.required]],
      },
      /** Validator used to validate the `Birth date` with the `Graduation date`  */
      {
        validator: BirthDate(this.getDetail()),
      } as AbstractControlOptions
    );
  }

  /** Used when push a new line in Academic Background table */
  newAcademic() {
    const academic = this.fb.group({
      id: [null],
      degree: ['', [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.max]],
      graduation_date: this.DateControl(),
      school_name: ['', [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.max]],
      faculty_name: ['', [FieldLengthValidator.maxNotRequired]],
    });
    return academic;
  }

  /** Add new row in Academic Background table then scroll to bottom */
  addAcademic() {
    this.length++;
    const academics = this.getAcademic();
    const academic = this.newAcademic();
    academics.push(academic);
    this.detect.detectChanges();
    this.scrollToBottom(this.academicContainer);
  }

  /** Patch the existing rows after fetching it from the server */
  patchAcademic(AcademicValue: AcademicBack) {
    const academics = this.getAcademic();
    const academic = this.newAcademic();
    academic.patchValue(AcademicValue);
    academics.push(academic);
  }

  /** Save the edit mode after adding/editing the Academic Background table rows */
  editForm() {
    if (!this.academicForm.valid || this.getAcademic().length === 0) return;
    this.empPersonalService.editAcademic(this.academicForm.value, this.currentEmpId).subscribe(academic => {
      this.employeeDetails.data.academicBackground = academic.data;
      this.employeeChild.employeeDetails.next(this.employeeDetails);
      this.closeEditMode();
    });
  }
}
