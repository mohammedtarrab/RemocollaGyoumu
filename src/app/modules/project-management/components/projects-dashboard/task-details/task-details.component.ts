import { Component, OnDestroy, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { EntriesLinksDialog } from '../../../shared/dialogs/entries-links/entries-links.dialog';
import { DashboardService } from '../../../services/dashboard.service';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { debounceTime, Subscription, tap ,map } from 'rxjs';
import { taskStatuses } from '../../../shared/constants/task-statuses';
import { TaskDetailsGridComponent } from './ag-grid/task-details.grid';
import { GridReadyEvent } from 'ag-grid-community';
import { TaskPriorities } from '../../../shared/constants/task-priorities';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { AuthenticationService } from 'src/app/core/services/authentication.service';

@Component({
  selector: 'app-task-details',
  templateUrl: './task-details.component.html',
  styleUrls: ['./task-details.component.scss'],
})
export class TaskDetailsComponent extends TaskDetailsGridComponent implements OnInit, OnDestroy {
  id: number = +this.router.snapshot.paramMap.get('id');
  entriesOwner: boolean = false;
  completedTask: boolean = false;
  employeeId;
  data;
  projects = [];
  taskDetailsFormGroup: UntypedFormGroup;
  editMode = false;
  seeMore = false;
  links = {
    administration: [],
    research: [],
    development: [],
  };
  loading: boolean = false;
  taskStatuses = taskStatuses;
  taskPriorities = TaskPriorities;
  sub$: Subscription;

  constructor(
    private fb: UntypedFormBuilder,
    private dialog: DialogService,
    private dashboardService: DashboardService,
    private router: ActivatedRoute,
    public translate: TranslateService,
    private location: Location,
    private auth: AuthenticationService
  ) {
    super(translate);
  }

  override ngOnInit(): void {
    super.ngOnInit();
    this.initFormGroup();
    this.sub$ = this.auth.user.subscribe(res => {
      this.employeeId = res.id;
    });
  }

  initFormGroup() {
    this.taskDetailsFormGroup = this.fb.group({
      name: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          control => FieldLengthValidator.maxNotRequired(control, 30),
        ],
      ],
      progress: [null, Validators.required],
      description: [null, [control => FieldLengthValidator.maxNotRequired(control, 50)]],
      estimatedHours: [
        null,
        [
          Validators.required,
          NumberValidator.numberValidator,
          Validators.min(1),
          control => FieldLengthValidator.maxNotRequired(control, 2),
        ],
      ],
      datePickerRange: this.fb.group({
        start: [null, Validators.required],
        end: [null, Validators.required],
      }),
      priority: [null, [Validators.required]],
      status: [null, [Validators.required]],
    });
  }

  getTaskDetails() {
    this.dashboardService.getTaskDetails(this.id, this.paginationConfig).subscribe({
      next: res => {
        this.data = res.data;
        this.data.taskStatus.forEach(res => {
          if (res.disable) {
            this.completedTask = true;
            return;
          } else this.completedTask = false;
        });
        if (this.data.employee.id === this.employeeId) this.entriesOwner = true;
        else this.entriesOwner = false;
        this.projects = res.projects;
        this.taskDetailsFormGroup.patchValue(
          {
            ...this.data,
            datePickerRange: {
              start: new Date(this.data.start),
              end: new Date(this.data.end),
            },
          },
          { emitEvent: false }
        );
        this.gridOptions.api.setRowData(res?.data?.entries);
        this.gridOptions.api.setPinnedBottomRowData([{ actual: res?.data?.totalFilterEntries }]);
        if (!this.entriesOwner || this.completedTask) {
          this.taskDetailsFormGroup.get('progress').disable({ emitEvent: false });
        }
      },
      error: error => {},
    });
  }

  save() {
    this.dashboardService
      .updateTask(this.id, {
        ...this.taskDetailsFormGroup.getRawValue(),
      })
      .subscribe({
        next: ({ data }) => {
          this.data = { ...this.data, ...data };
          this.editMode = false;
        },
      });
  }

  cancel() {
    this.editMode = false;
    this.taskDetailsFormGroup.patchValue(
      {
        ...this.data,
        datePickerRange: {
          start: new Date(this.data.start),
          end: new Date(this.data.end),
        },
      },
      { emitEvent: false }
    );
  }

  getControl(name) {
    return this.taskDetailsFormGroup.get(name);
  }

  openLinks() {
    this.dialog.openDialog(EntriesLinksDialog, {
      width: '30vw',
      height: '50vh',
      data: {
        accessTranslation: this.accessTranslation,
        links: this.links,
      },
    });
  }

  getFormControl(name) {
    return this.taskDetailsFormGroup.get(name) as UntypedFormControl;
  }

  openEdit() {
    this.editMode = true;
  }

  catchProgress() {
    const copyValue = JSON.parse(JSON.stringify(this.taskDetailsFormGroup?.controls['progress'].value)) || 0;
    const validValues = [0, 25, 50, 75, 100];

    this.taskDetailsFormGroup?.controls['progress']?.valueChanges
      .pipe(
        tap(progressValue => {
          if (validValues.includes(progressValue)) {
            this.loading = true;
            this.data.progress = progressValue;
          }
        }),
        debounceTime(1000)
      )
      .subscribe(progressValue => {
        if (validValues.includes(progressValue))
          this.dashboardService.updateTaskProgress(this.id, progressValue).subscribe({
            next: () => {
              this.loading = false;
            },
            error: () => {
              this.taskDetailsFormGroup?.controls['progress'].setValue(copyValue, { emitEvent: false });
              this.data.progress = copyValue;
              this.loading = false;
            },
          });
      });
  }

  isNumber(value: any): boolean {
    return typeof +value === 'number';
  }
  back() {
    this.location.back();
  }
  updateFilter(event) {
    this.catchFilterData(event?.formValue);
    this.getTaskDetails();
  }
  OnReady(event: GridReadyEvent) {
    this.getTaskDetails();
    this.catchProgress();
  }
  get getTooltip(): string {
    const status = this.data?.status;
    const projectStatus = this.data?.projectName?.status;

    if (projectStatus === 3 || projectStatus === 4) {
      return this.translate.instant('tooltip.project-closed');
    }

    return status >= 4 ? this.translate.instant('tooltip.task-completed') : this.translate.instant('buttons.edit');
  }
  override ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }
}
