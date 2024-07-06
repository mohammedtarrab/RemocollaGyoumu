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
import { BirthDate, MustGreat } from 'src/app/shared/validators/date.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { EmployeeListener } from '../../employee-listener';
import { EmployeePersonalService } from '../../employee-personal.service';
import { ColumnGrid } from '../../interfaces/column.grid.interface';
import { Work } from '../work.interface';
/**
 * Component representing the Work Section for editing work expertise details in the employee profile.
 */
@Component({
  selector: 'epm-edit-work-section',
  templateUrl: './work.edit.component.html',
  styleUrls: ['./work.edit.component.scss'],
})
export class WorkEditComponent extends EmployeeListener {
  /**
   * Reference to the work container in the component's template.
   * @type {ElementRef}
   */
  @ViewChild('epmWork') private workContainer: ElementRef;
  public workForm: UntypedFormGroup;
  public cardName = 'work';
  public accessTranslation =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.' + this.cardName;
  /**
   * The total length of work expertise rows.
   * @type {number}
   */
  public length = 0;
  /**
   * Array of columns defining the grid structure for displaying work expertise information.
   * @type {ColumnGrid[]}
   */
  public columns: ColumnGrid[] = [
    { field: 'job-title', columnSpan: 1 },
    { field: 'duration', columnSpan: 2 },
    { field: 'role', columnSpan: 1 },
    { field: 'responsibilities', columnSpan: 1 },
  ];

  /**
   * Array of column definitions for the work expertise table when push new row with fields.
   * @type {ColumnGrid[]}
   */
  public ColumnDef = [
    { control: 'project_name', field: 'job-title', type: 'input', tooltipContent: 'tooltip.enter-project-name' },
    { control: 'start', type: 'date', field: 'duration' },
    { control: 'end', type: 'date', field: 'duration' },
    { control: 'role', field: 'role', type: 'input', tooltipContent: 'tooltip.enter-employees-role-in-the-project' },
    { control: '', field: '', type: 'range' },
    {
      control: 'responsibilities',
      field: 'responsibilities',
      type: 'input',
      tooltipContent: 'tooltip.enter-employees-responsibilities-in-the-project',
    },
  ];

  constructor(
    public editTriggerChild: EditModeHandlingService,
    public translateServiceChild: TranslateService,
    private empPersonalService: EmployeePersonalService,
    private employeeChild: EmployeeManagementService,
    private fb: UntypedFormBuilder,
    private detect: ChangeDetectorRef,
    routChild: ActivatedRoute,
    notifierChild: notifierService
  ) {
    super(notifierChild, employeeChild, editTriggerChild, translateServiceChild, routChild);
    this.workForm = fb.group({
      workExpertise: fb.array([]),
    });
    let works = this.getData() || [];
    this.length = works.length;
    for (let i = 0; i < works.length; i++) {
      this.patchWork(works[i]);
    }
  }

  /**
   * Retrieves the work expertise data associated with the employee.
   * @return {any} The work expertise data.
   */
  getData() {
    return this.employeeDetails?.data.workExpertise;
  }

  /**
   * Creates a new form group representing a work row.
   * @return {UntypedFormGroup} The new work form group.
   */
  newWork() {
    this.length++;
    const work = this.fb.group(
      {
        id: [null],
        project_name: ['', [WhiteSpaceValidator.noWhiteSpace, Validators.required, FieldLengthValidator.max]],
        start: this.dateControl(),
        end: this.fb.group({
          year: ['', [Validators.required]],
          month: ['', [Validators.required]],
          day: [1],
        }),
        role: ['', [WhiteSpaceValidator.noWhiteSpace, Validators.required, FieldLengthValidator.max]],
        responsibilities: ['', [WhiteSpaceValidator.noWhiteSpace, Validators.required, FieldLengthValidator.max]],
      },
      {
        validator: MustGreat('start', 'end'),
      } as AbstractControlOptions
    );
    return work;
  }

  /**
   * Retrieves the form array controls for work rows.
   * @return {UntypedFormArray} The form array controls.
   */
  getWorksControl() {
    return (this.workForm.get('workExpertise') as UntypedFormArray).controls;
  }

  /**
   * Retrieves the form array for work rows.
   * @return {UntypedFormArray} The form array.
   */
  getWorks() {
    return this.workForm.get('workExpertise') as UntypedFormArray;
  }

  /**
   * Adds a new work row to the form array.
   */
  addWork() {
    const qualifications = this.getWorks();
    const qualification = this.newWork();
    qualifications.push(qualification);
    this.detect.detectChanges();
    this.scrollToBottom(this.workContainer);
  }

  /**
   * Patches a work entry to the form array after fetching data.
   * @param {Work} work - The work entry to patch.
   */
  patchWork(work: Work) {
    const qualifications = this.getWorks();
    const qualification = this.newWork();
    qualification.patchValue(work);
    qualifications.push(qualification);
  }

  /**
   * Creates a date control form group.
   * @return {UntypedFormGroup} The date control form group.
   */
  dateControl() {
    return this.fb.group(
      {
        year: ['', [Validators.required]],
        month: ['', [Validators.required]],
        day: [1],
      },
      {
        validator: BirthDate(this.getDetail()),
      } as AbstractControlOptions
    );
  }

  /**
   * Retrieves the date control form group for a specific field and index.
   * @param {number} index - The index of the work entry.
   * @param {string} field - The field for which to retrieve the date control.
   * @return {UntypedFormGroup} The date control form group.
   */
  getDateControl(index: number, field: string) {
    const date = ((this.workForm.get('workExpertise') as UntypedFormArray).controls[index] as UntypedFormGroup).get(
      field
    ) as UntypedFormGroup;
    return date;
  }

  /**
   * Edits the work form and updates the employee details on server.
   */
  editForm() {
    if (this.workForm.valid && this.getWorks().length > 0) {
      this.empPersonalService.editWork(this.workForm.value, this.currentEmpId).subscribe(res => {
        this.employeeDetails.data.workExpertise = res.data;
        this.employeeChild.employeeDetails.next(this.employeeDetails);
        this.closeEditMode();
      });
    }
  }
}
