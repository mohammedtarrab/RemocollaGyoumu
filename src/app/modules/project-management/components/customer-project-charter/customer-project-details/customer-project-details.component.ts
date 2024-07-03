import { Component, ElementRef, Input, OnChanges, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators, AbstractControl, FormControl } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CharterService } from '../../../services/charter.service';
import { ProjectCharter } from '../../../interfaces/project-charter.interface';
import { projectColors } from '../../../shared/constants/project-colors';
import { projectStatuses } from '../../../shared/constants/project-statuses';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { TranslateService } from '@ngx-translate/core';
import { DatesComparison } from 'src/app/shared/validators/date.validator';
/** Component for viewing the Customer Project Charter with its details */
@Component({
  selector: 'customer-project-details',
  templateUrl: './customer-project-details.component.html',
  styleUrls: ['./customer-project-details.component.scss'],
  providers: [DatePipe],
})
export class CustomerProjectDetailsComponent implements OnInit, OnChanges {
  @Input('projectDetails') projectDetails: ProjectCharter;
  @ViewChild('projectTasks', { static: true }) projectTasks: ElementRef<any>;
  @ViewChild('projectHours', { static: true }) projectHours: ElementRef<any>;

  private _projectStatuses = projectStatuses;
  public accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;
  public charterFormGroup: UntypedFormGroup;
  public seeMore = false;
  public editMode = false;
  public colors = projectColors;
  public projectStatus: number;
  public id: number;
  public teamMembers = [];

  /** Getters */
  public get projectStatuses() {
    return this._projectStatuses;
  }
  public set projectStatuses(value) {
    this._projectStatuses = value;
  }
  public get getTecrisControl() {
    return this.charterFormGroup.get('tecris') as FormControl;
  }

  constructor(
    private fb: UntypedFormBuilder,
    public charterService: CharterService,
    private datePipe: DatePipe,
    private router: Router,
    private route: ActivatedRoute,
    public translate: TranslateService
  ) {
    this.initFormGroup();
  }

  /** Watch projectDetails Input changes for filling charterFormGroup values*/
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['projectDetails'].currentValue) {
      this.projectStatus = +this.projectDetails.status;
      this.fillFormValues();
    }
  }

  /** Get the project id via CharterService */
  ngOnInit(): void {
    this.id = this.charterService.id;
  }

  initFormGroup() {
    this.charterFormGroup = this.fb.group(
      {
        name: [
          null,
          [
            Validators.required,
            WhiteSpaceValidator.noWhiteSpace,
            (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 20),
          ],
        ],
        color: [null, Validators.required],
        start: [null, Validators.required],
        end: [null, Validators.required],
        description: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100)]],
        projectManager: this.fb.group({
          id: [null, [Validators.required]],
          role: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 20)]],
          nameKanji: [null],
          nameFamilyKanji: [null],
          responsibilities: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100)]],
          tecris: [false],
        }),
      },
      /** This is a shared date comparison for compare the start-end date validations */
      {
        validator: DatesComparison('start', 'end', 'project_date_validation'),
      }
    );
  }

  /** Fill the form values after fetching it from server */
  fillFormValues(updatedData?: ProjectCharter) {
    this.charterFormGroup.enabled;
    const data = updatedData ? updatedData : this.projectDetails;
    this.charterFormGroup.get('name').disable({ onlySelf: true });
    this.charterFormGroup.patchValue({
      name: data.name,
      color: data.color,
      start: data.start,
      end: data.end,
      description: data.description,
    });
    this.charterFormGroup.get('projectManager').patchValue({
      ...data.projectManager,
      id: data.projectManager.id || null,
      role: data.projectManager?.role || null,
      responsibilities: data.projectManager?.responsibilities || null,
    });
  }

  /** Change the status by calling Endpoint from Charter service */
  onChangeProjectStatus(status: number) {
    this.charterService.changeProjectStatus(this.id, status).subscribe(res => {
      this.projectDetails.status = status;
    });
  }

  /** Save the changes after click on save icon */
  save() {
    const projectData = {
      ...this.charterFormGroup.value,
      name: this.projectDetails.name,
      projectManager: {
        ...this.charterFormGroup.value['projectManager'],
        id: this.charterFormGroup.value['projectManager']['id'],
      },
      /** Date pipe is used for cut the time zone value by changing the shape of date to receive it from Endpoint */
      start: this.datePipe.transform(this.charterFormGroup.value.start, 'yyyy-MM-dd'),
      end: this.datePipe.transform(this.charterFormGroup.value.end, 'yyyy-MM-dd'),
    };
    this.charterService.updateProjectCharter(this.id, projectData).subscribe(res => {
      /** When project details updated then emit refresh to the page details to keep everything up-to-date */
      this.charterService.triggerProjectDetails.emit('refresh');
      this.editMode = false;
    });
  }

  switchEditMode() {
    /** Can not open the edit mode in clode project (canceled status = 3 | completed status = 4) */
    if (this.projectDetails.status === 3 || this.projectDetails.status === 4) return;
    this.editMode = !this.editMode;
  }

  back() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }

  /** Date validation For making save button disabled of invalid */
  checkDates(start: string, end: string): boolean {
    const startDate = new Date(start);
    const endDate = new Date(end);
    return startDate >= endDate;
  }
}
