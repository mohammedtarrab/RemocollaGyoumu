import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { DatePipe } from '@angular/common';
import { CharterService } from '../../../services/charter.service';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';

@Component({
  selector: 'add-task-dialog-user',
  templateUrl: './add-task.dialog.html',
  styleUrls: ['./add-task.dialog.scss'],
  providers: [DatePipe],
})
export class AddTaskDialog implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;
  addTaskFormGroup: UntypedFormGroup;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<AddTaskDialog>,
    private fb: UntypedFormBuilder,
    private datePipe: DatePipe,
    public charterService: CharterService
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
  }

  cancel() {
    this.dialogRef.close();
  }

  close() {
    const formValue = {
      ...this.addTaskFormGroup.value,
      datePickerRange: {
        start: this.datePipe.transform(this.addTaskFormGroup.get('datePickerRange').get('start').value, 'yyyy-MM-dd'),
        end: this.datePipe.transform(this.addTaskFormGroup.get('datePickerRange').get('end').value, 'yyyy-MM-dd'),
      },
    };
    this.charterService.addNewTask(this.data.id, formValue).subscribe(res => {
      this.dialogRef.close(this.fb.group(res.data));
    });
  }

  private initFormGroup() {
    this.addTaskFormGroup = this.fb.group({
      name: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          control => FieldLengthValidator.maxNotRequired(control, 30),
        ],
      ],
      datePickerRange: this.fb.group({
        start: [null, [Validators.required]],
        end: [null, [Validators.required]],
      }),
      estimatedHours: [
        null,
        [
          Validators.required,
          NumberValidator.numberValidator,
          Validators.min(1),
          control => FieldLengthValidator.maxNotRequired(control, 2),
        ],
      ],
      priority: [2, [Validators.required]],
      employeeId: [null, [Validators.required]],
      description: [null, control => FieldLengthValidator.maxNotRequired(control, 50)],
      status: [1],
    });
    this.addTaskFormGroup.get('datePickerRange').addValidators([Validators.required]);
  }

  private updateFormGroup() {
    this.addTaskFormGroup.patchValue({ ...this.data });
  }

  getFormControl(name: string): UntypedFormControl {
    return this.addTaskFormGroup?.get(name) as UntypedFormControl;
  }
}
