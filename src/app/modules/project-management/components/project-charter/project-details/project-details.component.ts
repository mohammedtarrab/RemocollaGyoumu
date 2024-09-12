import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import {
  UntypedFormGroup,
  UntypedFormBuilder,
  Validators,
  FormGroup,
  FormControl,
  UntypedFormControl,
} from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CharterService } from '../../../services/charter.service';
import { ProjectCharter } from '../../../interfaces/project-charter.interface';
import { projectColors } from '../../../shared/constants/project-colors';
import { taskStatuses } from '../../../shared/constants/task-statuses';
import { projectStatuses } from '../../../shared/constants/project-statuses';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { TaskStatusChartComponent } from './charts/task-status-chart/task-status-chart.component';
import { SpentHoursChartComponent } from './charts/spent-hours-chart/spent-hours-chart.component';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { DatePipe } from '@angular/common';
import { WindowService } from 'src/app/shared/services/window.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'project-details',
  templateUrl: './project-details.component.html',
  styleUrls: ['./project-details.component.scss'],
  providers: [DatePipe],
})
export class ProjectDetailsComponent implements OnInit {
  @ViewChild(TaskStatusChartComponent) taskStatusChart: TaskStatusChartComponent;
  @ViewChild(SpentHoursChartComponent) spentHoursChart: SpentHoursChartComponent;
  charterFormGroup: UntypedFormGroup;
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;
  seeMore = false;
  editMode = false;
  taskStatus = taskStatuses;
  colors = projectColors;
  projectDetails: ProjectCharter;
  hoursChartFormGroup: UntypedFormGroup;
  projectStatuses = projectStatuses;
  id: number;
  canEditProject = false;
  isClosedProject = false;
  currentManager: any;
  startDateFiltered: string = '';
  endDateFiltered: string = '';
  subStart$: Subscription;
  subEnd$: Subscription;
  constructor(
    private fb: UntypedFormBuilder,
    public translate: TranslateService,
    public charterService: CharterService,
    private datePipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    this.id = this.charterService.id;
    this.getProjectCharter();
    this.onLangChange();
    this.subStart$ = this.charterFormGroup.valueChanges.subscribe(() => {
      this.validateDates();
    });
  }

  initFormGroup() {
    this.charterFormGroup = this.fb.group(
      {
        name: [
          null,
          [
            Validators.required,
            WhiteSpaceValidator.noWhiteSpace,
            control => FieldLengthValidator.maxNotRequired(control, 50),
          ],
        ],
        description: [null, [control => FieldLengthValidator.maxNotRequired(control, 200)]],
        color: [null, Validators.required],
        projectManager: [null, Validators.required],
        status: [null, Validators.required],
        start: [null],
        end: [null],
      },
      { validators: this.dateValidator }
    );
  }
  dateValidator(group: FormGroup): { [key: string]: any } | null {
    const start = group.get('start')?.value;
    const end = group.get('end')?.value;
    if (new Date(start) > new Date(end)) {
      return { invalidRange: true };
    }
    return null;
  }

  validateDates(): void {
    const endControl = this.charterFormGroup.get('end');
    if (this.charterFormGroup.errors && this.charterFormGroup.errors['invalidRange']) {
      endControl.markAsTouched();
      endControl.setErrors({ invalidEndDate: true }, { emitEvent: true });
    } else {
      if (endControl.hasError('invalidEndDate')) {
        endControl.setErrors(null);
      }
    }
  }
  getProjectCharter() {
    this.charterService.getProjectCharter(this.id).subscribe(res => {
      this.currentManager = {
        ...res.data?.projectManager,
        name: res.data.projectManager?.nameFamilyKanji + ' ' + res.data.projectManager?.nameKanji,
      };
      this.projectDetails = res.data;
      if (this.projectDetails.hours == null || !this.projectDetails.hours) this.projectDetails.hours = 0;
      this.isClosedProject = [3, 4].includes(this.projectDetails.status);
      this.canEditProject = res.canEditProject;
      this.fillFormValues();
      this.drawCharts(res);
    });
  }

  drawCharts(res) {
    [this.taskStatusChart, this.spentHoursChart].forEach(chart => {
      chart.setData(res);
      chart.draw();
    });
  }

  fillFormValues() {
    this.charterFormGroup.patchValue({
      name: this.projectDetails.name,
      description: this.projectDetails.description,
      color: this.projectDetails.color,
      projectManager: this.projectDetails.projectManager?.id,
      status: this.projectDetails.status,
      start: this.projectDetails.start,
      end: this.projectDetails.end,
    });
  }

  save() {
    const nameControl = this.charterFormGroup.get('name');
    if (nameControl) {
      let nameValue = nameControl.value;
      nameValue = nameValue.replace(/\s+/g, ' ').trim();
      nameControl.setValue(nameValue);
    }
    const formValue = {
      ...this.charterFormGroup.value,
      start: this.datePipe.transform(this.charterFormGroup.value.start, 'yyyy-MM-dd'),
      end: this.datePipe.transform(this.charterFormGroup.value.end, 'yyyy-MM-dd'),
    };
    this.charterService.updateProjectCharter(this.id, formValue).subscribe(res => {
      this.projectDetails.color = res.data.color;
      this.projectDetails.name = res.data.name;
      this.projectDetails.description = res.data.description;
      this.projectDetails.projectManager = res.data.projectManager;
      this.currentManager = {
        ...res.data.projectManager,
        name: res.data.projectManager.nameFamilyKanji + ' ' + res.data.projectManager.nameKanji,
      };
      this.projectDetails.status = res.data.status;
      this.projectDetails.start = res.data.start;
      this.projectDetails.end = res.data.end;
      this.isClosedProject = [3, 4].includes(this.projectDetails.status);
      this.editMode = false;
    });
  }
  onLangChange() {
    this.translate.onLangChange.subscribe(lang => {
      [this.taskStatusChart, this.spentHoursChart].forEach(chart => {
        chart.updateLang();
      });
    });
  }

  switchEditMode() {
    if (!this.canEditProject) return;
    this.editMode = !this.editMode;
  }
  exportExcelProjectDetails() {
    this.charterService.exportProjectDetails(this.id, this.startDateFiltered, this.endDateFiltered).subscribe({
      next: res => {
        let fileName: string;
        if (this.startDateFiltered && this.endDateFiltered) {
          fileName = `${this.translate.instant(this.projectDetails.name)}  ${this.startDateFiltered} ~ ${this.endDateFiltered}`;
        } else {
          fileName = `${this.translate.instant(this.projectDetails.name)}  ${this.projectDetails.start} ~ ${this.projectDetails.end}`;
        }
        WindowService.exportExcelFile(res, fileName);
      },
    });
  }
  getDate(date: any) {
    if (date === null) {
      this.startDateFiltered = null;
      this.endDateFiltered = null;
    } else {
      if (date.start) {
        if (typeof date.start === 'object' && date.start.year && date.start.month) {
          this.startDateFiltered = `${date.start.year}-${String(date.start.month)}-${date.start.day}`;
        } else {
          this.startDateFiltered = date.start;
        }
      }

      if (date.end) {
        if (typeof date.end === 'object' && date.end.year && date.end.month) {
          this.endDateFiltered = `${date.end.year}-${String(date.end.month)}-${date.end.day}`;
        } else {
          this.endDateFiltered = date.end;
        }
      }
    }
  }
}
