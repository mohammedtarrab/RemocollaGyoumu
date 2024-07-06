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
import { BirthDate, FullOrNullDate, MustGreat } from 'src/app/shared/validators/date.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { EmployeeListener } from '../../employee-listener';
import { EmployeePersonalService } from '../../employee-personal.service';
import { EmploymentHistory } from '../employment-history.interface';
/** Component responsible for the edit mode of the Employment History table */
@Component({
  selector: 'epm-edit-history-section',
  templateUrl: './history.edit.component.html',
  styleUrls: ['./history.edit.component.scss'],
})
export class HistoryEditComponent extends EmployeeListener {
  @ViewChild('epmHistory') private historyContainer: ElementRef;
  public historyForm: UntypedFormGroup;
  public cardName = 'employment-history';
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
    this.historyForm = fb.group({
      employeeHistories: fb.array([]),
    });
    let histories = this.getData() || [];
    this.length = histories.length;
    for (let i = 0; i < histories.length; i++) {
      this.patchHistory(histories[i]);
    }
  }

  /** Getter for Employment History */
  getData() {
    return this.employeeDetails?.data.employeeHistory;
  }

  /** Getter for Employment History Controls */
  getHistoryControls() {
    return (this.historyForm.get('employeeHistories') as UntypedFormArray).controls;
  }

  /** Getter for Employment History Form Array */
  getHistory() {
    return this.historyForm.get('employeeHistories') as UntypedFormArray;
  }

  /** Getter for Employment History (joining_date, resigning_date) values as UntypedFormGroup for use it in dateForm in <app-date-handler> */
  getDateControl(index: number, field: 'joining_date' | 'resigning_date') {
    return ((this.historyForm.get('employeeHistories') as UntypedFormArray).controls[index] as UntypedFormGroup).get(
      field
    ) as UntypedFormGroup;
  }

  /** Getter for Employment History values as AbstractControl */
  getControl(index: number, field: string) {
    return ((this.historyForm.get('employeeHistories') as UntypedFormArray).controls[index] as UntypedFormGroup).get(
      field
    );
  }

  /** Used when push a new line in Employment History table */
  newHistory() {
    this.length++;
    const history = this.fb.group(
      {
        id: [null],
        joining_date: this.DateControl(),
        company_name: ['', [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.max]],
        department: ['', [FieldLengthValidator.maxNotRequired]],
        resigning_date: this.fb.group(
          {
            year: [''],
            month: [''],
            day: [''],
          },
          {
            validator: FullOrNullDate(),
          } as AbstractControlOptions
        ),
      },
      {
        validator: MustGreat('joining_date', 'resigning_date', false),
      } as AbstractControlOptions
    );
    return history;
  }

  /** Getter for a Date FormGroup (Year - Month - Day) with shared validator used to validate the `Birth date` with the `Graduation date` */
  DateControl() {
    return this.fb.group(
      {
        year: ['', [Validators.required]],
        month: ['', [Validators.required]],
        day: [''],
      },
      /** Validator used to validate the `Birth date` with the `Graduation date`  */
      {
        validator: BirthDate(this.getDetail()),
      } as AbstractControlOptions
    );
  }

  /** Add new row in Employment History table then scroll to bottom */
  addHistory() {
    const histories = this.getHistory();
    const history = this.newHistory();
    histories.push(history);
    this.detect.detectChanges();
    this.scrollToBottom(this.historyContainer);
  }

  /** Patch the existing rows after fetching it from the server */
  patchHistory(historyValue: EmploymentHistory) {
    const histories = this.getHistory();
    const history = this.newHistory();
    history.patchValue(historyValue);
    histories.push(history);
  }

  /** Save the edit mode after adding/editing the Employment History table rows */
  editForm() {
    if (this.getHistory().length > 0 && this.historyForm.valid) {
      this.empPersonalService.editHistory(this.historyForm.value, this.currentEmpId).subscribe(res => {
        this.employeeDetails.data.employeeHistory = res.data;
        this.employeeChild.employeeDetails.next(this.employeeDetails);
        this.closeEditMode();
      });
    }
  }
}
