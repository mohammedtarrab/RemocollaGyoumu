import { Component, OnInit, Inject } from '@angular/core';
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
/**
 * Dialog responsible for creating new folder in folders list.
 */
@Component({
  selector: 'app-create-folder-dialog',
  templateUrl: './create-folder-dialog.component.html',
  styleUrls: ['./create-folder-dialog.component.scss'],
})
export class CreateFolderDialogComponent implements OnInit {
  accessTranslation = availableRoutes.accountingMaterial + '.' + availableRoutes.foldersList;
  currentYear;
  folderFormGroup: UntypedFormGroup;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<CreateFolderDialogComponent>,
    private fb: UntypedFormBuilder
  ) {
    this.initFormGroup();
  }

  ngOnInit(): void {
    if (this.data?.editMode) {
      this.folderFormGroup.patchValue({
        ...this.data?.formData,
        date: {
          year: +this.data?.formData.date.split('-')[0],
          month: +this.data?.formData.date.split('-')[1],
          day: +this.data?.formData.date.split('-')[2],
        },
      });
    }
  }

  private initFormGroup() {
    this.folderFormGroup = this.fb.group({
      id: [null],
      number: [
        null,
        [
          Validators.required,
          NumberValidator.numberValidator,
          (control: AbstractControl) => FieldLengthValidator.max(control, 50),
        ],
      ],
      date: this.fb.group({
        year: [null, Validators.required],
        month: [null, Validators.required],
        day: [null, Validators.required],
      }),
      client: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          (control: AbstractControl) => FieldLengthValidator.max(control, 128),
        ],
      ],
      title: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          (control: AbstractControl) => FieldLengthValidator.max(control, 128),
        ],
      ],
      amount: [null, [Validators.required, NumberValidator.numberValidator, Validators.max(10000000000)]],
      notes: [null, (control: AbstractControl) => FieldLengthValidator.max(control, 200)],
    });
  }

  getFormControl(name) {
    return this.folderFormGroup.get(name) as UntypedFormGroup;
  }

  cancel() {
    this.dialogRef.close();
  }

  save() {
    this.dialogRef.close(this.folderFormGroup.value);
  }
}
