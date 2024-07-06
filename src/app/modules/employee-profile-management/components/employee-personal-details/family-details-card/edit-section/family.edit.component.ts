import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EmployeeManagementService } from 'src/app/modules/employee-profile-management/shared/services/employee-profile.service';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { EditModeHandlingService } from 'src/app/shared/services/edit-mode-handling.service';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { EmployeeListener } from '../../employee-listener';
import { EmployeePersonalService } from '../../employee-personal.service';
import { FamilyDetails } from '../family-details.interface';
import { JapaneseNamesValidator } from '../../../../../../shared/validators/japaneseNames.validator';
/** Component responsible for the edit mode of the Family Details table */
@Component({
  selector: 'epm-edit-family-section',
  templateUrl: './family.edit.component.html',
  styleUrls: ['./family.edit.component.scss'],
})
export class FamilyEditComponent extends EmployeeListener {
  @ViewChild('familyDetails') private familyContainer: ElementRef;
  public familyForm: UntypedFormGroup;
  public cardName = 'family-details';
  public length = 0;
  public accessTranslation =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.' + this.cardName;
  constructor(
    private empPersonalService: EmployeePersonalService,
    private employeeChild: EmployeeManagementService,
    public editTriggerChild: EditModeHandlingService,
    public translateServiceChild: TranslateService,
    private routChild: ActivatedRoute,
    private detect: ChangeDetectorRef,
    private fb: UntypedFormBuilder,
    private notifierChild: notifierService
  ) {
    super(notifierChild, employeeChild, editTriggerChild, translateServiceChild, routChild);
    this.familyForm = fb.group({
      familyDetails: fb.array([]),
    });
    let members = this.getData() || [];
    this.length = members.length;
    for (let i = 0; i < members.length; i++) {
      this.patchMember(members[i]);
    }
  }

  /** Getter for Family Details */
  getData() {
    return this.employeeDetails?.data.familyDetails;
  }

  /** Getter for Family Details Controls */
  getMembersControls() {
    return (this.familyForm.get('familyDetails') as UntypedFormArray).controls;
  }

  /** Getter for Family Details Form Array */
  getMembers() {
    return this.familyForm.get('familyDetails') as UntypedFormArray;
  }

  /** Getter for a Date FormGroup (Year - Month - Day) */
  DateControl() {
    return this.fb.group({
      year: ['', [Validators.required]],
      month: ['', [Validators.required]],
      day: ['', [Validators.required]],
    });
  }

  /** Getter for displaying provided control value for view it in table rows */
  getControl(index: number, field: string) {
    return ((this.familyForm.get('familyDetails') as UntypedFormArray).controls[index] as UntypedFormGroup).get(
      field
    ) as UntypedFormGroup;
  }

  /** Get the date control as a FormGroup to pass it to <app-date-handler> */
  getDateControl(index: number, field: 'date_of_birth') {
    return ((this.familyForm.get('familyDetails') as UntypedFormArray).controls[index] as UntypedFormGroup).get(
      field
    ) as UntypedFormGroup;
  }

  /** Used when push a new line in Family Details table */
  newMember() {
    const member = this.fb.group({
      id: [null],
      relationship: [
        '',
        [Validators.required, WhiteSpaceValidator.noWhiteSpace, JapaneseNamesValidator.nameKanjiValidator],
      ],
      name_kanji: [
        '',
        [Validators.required, WhiteSpaceValidator.noWhiteSpace, JapaneseNamesValidator.nameKanjiValidator],
      ],
      name_katakana: [
        '',
        [Validators.required, WhiteSpaceValidator.noWhiteSpace, JapaneseNamesValidator.nameKanjiValidator],
      ],
      grade_in_school: ['', [FieldLengthValidator.maxNotRequired]],
      date_of_birth: this.DateControl(),
      gender: [2],
      is_social_insurance: [false],
    });
    return member;
  }

  /** Add new row in Family Details table then scroll to bottom */
  addMember() {
    this.length++;
    if (this.familyForm.valid) {
      const members = this.getMembers();
      const member = this.newMember();
      members.push(member);
      this.detect.detectChanges();
      this.scrollToBottom(this.familyContainer);
    }
  }

  /** Patch the existing rows after fetching it from the server */
  patchMember(familyMember: FamilyDetails) {
    const members = this.getMembers();
    const member = this.newMember();
    member.patchValue(familyMember);
    members.push(member);
  }

  /** Save the edit mode after adding/editing the Family Details table rows */
  editForm() {
    if (this.getMembers().length > 0 && this.familyForm.valid) {
      this.empPersonalService.editFamilyDetails(this.familyForm.value, this.currentEmpId).subscribe(family => {
        this.employeeDetails.data.familyDetails = family.data;
        this.employeeChild.employeeDetails.next(this.employeeDetails);
        this.closeEditMode();
      });
    }
  }
}
