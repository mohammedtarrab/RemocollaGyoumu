import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import {
  UntypedFormGroup,
  UntypedFormArray,
  UntypedFormBuilder,
  Validators,
  AbstractControlOptions,
  UntypedFormControl,
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TimeSlot } from 'src/app/modules/employee-work-management/interfaces/overtime/time-slot.interface';
import { AddTimeSlotComponent } from '../add-time-slot/add-time-slot.component';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { Subscription } from 'rxjs';
import { FillInReportService } from '../../../services/fil-in-report.service';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { Break } from '../../../interfaces/overtime/break.interface';
import { Project } from '../../../interfaces/overtime/project.interface';
import { RangValidator } from '../../day-type-timeline/range.validator';
import { DashboardService } from 'src/app/modules/project-management/services/dashboard.service';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';

@Component({
  selector: 'app-add-entry',
  templateUrl: './add-entry.component.html',
  styleUrls: ['./add-entry.component.scss'],
  providers: [RangValidator],
})
export class AddEntryComponent implements OnInit, OnDestroy {
  timeSlotForm: UntypedFormGroup;
  selectedTimeSlot: TimeSlot;
  entryTypes: { projects: any[]; breaks: any[] };
  translationAccess: string = availableRoutes.employeeTimeManagement + '.' + availableRoutes.overtimeSettings;
  m4translationAccess = availableRoutes.employeeTimeManagement + '.' + availableRoutes.fillInDayReport;
  m23AccessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsDashboard;
  projectControl: UntypedFormControl;
  model = 'task';
  optionSelectedOfEntry: Project | Break;
  sub$: Subscription;
  tasks = [];
  disableTask: boolean = false;
  isLoading = false;
  constructor(
    @Inject(MAT_DIALOG_DATA)
    public data: {
      config;
      entryTypesForm: UntypedFormArray;
      timeSlotIndex: number;
      entryTypes: { projects: any[]; breaks: any[] };
      unAvailableTimes;
      pins;
    },
    private dashboardService: DashboardService,
    private fb: UntypedFormBuilder,
    private dialogRef: MatDialogRef<AddTimeSlotComponent>,
    private notify: notifierService,
    private fillInReportService: FillInReportService,
    private translate: TranslateService,
    private valid: RangValidator
  ) {
    this.projectControl = fb.control('', []);
  }

  ngOnInit(): void {
    this.entryTypes = this.data.entryTypes;
    this.getCurrentSlotValues();
    this.initialize();
    if (!this.timeSlotForm.get('model').value || this.timeSlotForm.get('model').value === 'project') {
      this.timeSlotForm.get('model').setValue('task');
    }
    this.sub$ = this.timeSlotForm.get('model').valueChanges.subscribe(data => {
      this.timeSlotForm.markAsUntouched();
    });
  }

  reset(e: any) {
    this.timeSlotForm.get('model_id').reset(null);
    this.timeSlotForm.get('model_object').reset(null);
    //   this.timeSlotForm.get('project_type').reset(0);
    if (typeof this.data.timeSlotIndex !== 'number') {
      this.timeSlotForm.get('starts_at').reset(null);
      this.timeSlotForm.get('ends_at').reset(null);
      this.timeSlotForm.get('title').reset(null);
      this.timeSlotForm.get('description').reset(null);
    }
  }

  onSelectOption(optionValue: any, from: string) {
    this.optionSelectedOfEntry = optionValue;
    if (from === 'break') {
      this.timeSlotForm.get('title').setValue(optionValue.title);
      if (typeof (this.optionSelectedOfEntry as Break).start_time === 'number')
        this.timeSlotForm.get('starts_at').setValue((this.optionSelectedOfEntry as Break).start_time);
      if (typeof (this.optionSelectedOfEntry as Break).start_time === 'number')
        this.timeSlotForm.get('ends_at').setValue((this.optionSelectedOfEntry as Break).end_time);
    } else {
      this.isLoading = true;
      this.getControl('model_id').setValue(null);
      this.dashboardService.getMemberTasks(optionValue?.id).subscribe({
        next: res => {
          this.checkValidTask(res.data); // const backupTask: UntypedFormGroup = this.timeSlotForm.value;
        },
        error: () => {
          this.isLoading = false;
          return;
        },
      });
    }
  }

  projectTypeChange(e) {
    this.timeSlotForm.get('model_id').setValue(null);
  }

  getCurrentSlotValues() {
    const timeSlots = this.data.entryTypesForm.value;
    this.selectedTimeSlot = timeSlots[this.data.timeSlotIndex];
  }

  initialize() {
    if (this.selectedTimeSlot?.model_object) {
      this.tasks.push(this.selectedTimeSlot?.model_object);
      this.projectControl.patchValue(this.selectedTimeSlot?.model_object?.project?.id);
    }
    this.timeSlotForm = this.fb.group(
      {
        /** model_id=Task || break */
        model_id: [this.selectedTimeSlot?.model_id, [Validators.required]],
        /** model =project || break */
        model: [this.selectedTimeSlot?.model],
        /** model_object=Project title */
        model_object: [this.selectedTimeSlot?.model_object],
        /** model_object=Entry */
        title: [this.selectedTimeSlot?.title, [Validators.required, WhiteSpaceValidator.noWhiteSpace]],

        // project_type: [
        //   typeof this.selectedTimeSlot?.project_type == 'number' ? this.selectedTimeSlot?.project_type : null,
        //   [Validators.required],
        // ],
        starts_at: [
          typeof this.selectedTimeSlot?.starts_at === 'number' ? this.selectedTimeSlot.starts_at : null,
          [Validators.required],
        ],
        ends_at: [
          typeof this.selectedTimeSlot?.ends_at === 'number' ? this.selectedTimeSlot.ends_at : null,
          [Validators.required],
        ],
        type: [this.selectedTimeSlot?.type || 3],
        entry_link: [this.selectedTimeSlot?.entry_link],
        description: [this.selectedTimeSlot?.description],
        color: [this.selectedTimeSlot?.color],
      },
      {
        validator: this.valid.applyValid('starts_at', 'ends_at', true, true),
      } as AbstractControlOptions
    );
    // this.updateValidatorsBasedOnMode(this.timeSlotForm.get('model')?.value);

    this.timeSlotForm.get('model')?.valueChanges.subscribe(mode => {
      this.updateValidatorsBasedOnMode(mode);
    });
    if (this.selectedTimeSlot?.model_object?.project) {
      this.isLoading = true;
      this.dashboardService.getMemberTasks(this.selectedTimeSlot?.model_object?.project?.id).subscribe(res => {
        this.checkValidTask(res.data);
      });
    }
  }
  checkValidTask(tasks: any[]) {
    if (this.data.timeSlotIndex === null) {
      this.isLoading = false;
      this.disableTask = false;
      this.tasks = tasks;
      return;
    } else {
      const backupTask = this.timeSlotForm.value.model_object;
      this.disableTask = false;
      this.tasks = [];
      this.isLoading = false;
      tasks.forEach(task => {
        if (task.id === this.timeSlotForm.value.model_object.id) {
          this.tasks = tasks;
          this.timeSlotForm.get('model_id').enable();
          return;
        }
      });
      if (this.tasks.length === 0) {
        this.disableTask = true;
        this.timeSlotForm.get('model_id').setValue(this.timeSlotForm.value.model_object.id);
        this.tasks.push(backupTask);
        this.timeSlotForm.get('model_id').disable();
        return;
      }
    }
  }
  updateValidatorsBasedOnMode(mode: string): void {
    if (mode === 'task') {
      this.timeSlotForm.get('model_id')?.setValidators([Validators.required]);
    } else if (mode === 'break') {
      this.timeSlotForm.get('model_id')?.clearValidators();
    }
    this.timeSlotForm.get('model_id')?.updateValueAndValidity();
  }

  getEntryTypesFormGroup(): UntypedFormGroup {
    return this.data.entryTypesForm.controls[this.data.timeSlotIndex] as UntypedFormGroup;
  }

  getControl(field: string): UntypedFormControl {
    return this.timeSlotForm?.get(field) as UntypedFormControl;
  }

  saveTimeSlot() {
    const exist: boolean = this.selectedTimeSlot === undefined ? true : false;
    const copyEntryTypesArray = JSON.parse(JSON.stringify(this.data.entryTypesForm.value));
    if (exist) copyEntryTypesArray.push(this.timeSlotForm.value);
    if (!exist) copyEntryTypesArray[this.data.timeSlotIndex] = this.timeSlotForm.value;
    if (!this.fillInReportService.validateTimeSlot(copyEntryTypesArray, this.data.unAvailableTimes, this.data.pins)) {
      if (this.fillInReportService.conflictWithArrivalTime) {
        this.notify.showNotification(this.translate.instant(`input-validation.conflict-arrival`));
        return;
      } else if (this.fillInReportService.conflictWithDepartureTime) {
        this.notify.showNotification(this.translate.instant(`input-validation.conflict-deparutre`));
        return;
      } else {
        this.notify.showNotification(this.translate.instant(`input-validation.conflict-entry`));
        return;
      }
    }
    exist ? this.pushNewSlot() : this.patchSlot();
    this.sort();
    this.closeDialog();
  }

  sort() {
    const x = this.data.entryTypesForm?.value;
    x?.sort((a: any, b: any) => {
      return a.starts_at - b.starts_at;
    });
    this.data.entryTypesForm.setValue(x);
  }

  pushNewSlot() {
    // const selected: EntryType = this.optionSelectedOfEntry as any;
    let model =
      typeof this.getControl('model_id').value == 'number'
        ? this.findTask(this.getControl('model_id').value)
        : this.getControl('model_id').value;
    let group = this.fb.group({
      id: null,
      model_id: model.id,
      model_object: model,
      model: this.getControl('model').value,
      // project_type: this.getControl('project_type').value,
      starts_at: this.getControl('starts_at').value,
      ends_at: this.getControl('ends_at').value,
      title: this.getControl('title').value,
      color: model.color,
      type: this.getControl('type').value,
      entry_link: this.getControl('entry_link').value,
      description: this.getControl('description').value,
      // canEditEntry: [true],
    });
    this.data.entryTypesForm.push(group);
  }
  findTask(id: number) {
    return this.tasks.find(task => task.id == id);
  }
  patchSlot() {
    // const selected: EntryType = this.optionSelectedOfEntry as any;
    let model =
      typeof this.getControl('model_id').value == 'number'
        ? this.findTask(this.getControl('model_id').value)
        : this.getControl('model_id').value;
    this.getEntryTypesFormGroup().patchValue({
      model_id: model.id,
      model_object: model,
      model: this.getControl('model').value,
      // project_type: this.getControl('project_type').value,
      starts_at: this.getControl('starts_at').value,
      ends_at: this.getControl('ends_at').value,
      type: this.getControl('type').value,
      title: this.getControl('title').value,
      color: model.color,
      entry_link: this.getControl('entry_link').value,
      description: this.getControl('description').value,
      // canEditEntry: [true],
    });
  }

  // getSelectedEntryType(): EntryType {
  //   let selectedEntryType: EntryType;
  //   if (this.getControl('model').value == 'project') {
  //     this.entryTypes.projects.forEach(e => {
  //       if (e.id == this.getControl('model_id').value) {
  //         selectedEntryType = e;
  //       }
  //     });
  //   } else {
  //     this.entryTypes.breaks.forEach(e => {
  //       if (e.id == this.getControl('model_id').value) {
  //         selectedEntryType = e;
  //       }
  //     });
  //   }
  //   return selectedEntryType;
  // }

  checkIfValid(): boolean {
    if (this.timeSlotForm.get('ends_at').value) {
      if (this.timeSlotForm.get('ends_at').value <= this.timeSlotForm.get('starts_at').value) return false;
    }
    return true;
  }

  closeDialog() {
    this.dialogRef.close();
  }

  ngOnDestroy(): void {
    this.sub$?.unsubscribe();
  }
}
