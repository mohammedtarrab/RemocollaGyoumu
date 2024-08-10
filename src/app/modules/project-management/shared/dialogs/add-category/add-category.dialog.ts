import { Component, Inject, OnInit, ViewChild, ElementRef } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';

@Component({
  selector: 'add-category-dialog-user',
  templateUrl: './add-category.dialog.html',
  styleUrls: ['./add-category.dialog.scss'],
})
export class AddCategoryDialog implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;
  addCategoryFormGroup: UntypedFormGroup;

  @ViewChild('categoryName') categoryName: ElementRef<HTMLInputElement>;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<AddCategoryDialog>,
    private fb: UntypedFormBuilder
  ) {}

  getFormControl() {
    return this.addCategoryFormGroup.get('categoryName') as UntypedFormControl;
  }

  ngOnInit(): void {
    this.initFormGroup();
    // this.updateFormGroup();
  }

  cancel() {
    this.dialogRef.close();
  }

  private initFormGroup() {
    this.addCategoryFormGroup = this.fb.group({
      categoryName: [
        this.data ? this.data.value : null,
        [
          Validators.required,
          control => FieldLengthValidator.maxNotRequired(control, 30),
          WhiteSpaceValidator.noWhiteSpace,
        ],
      ],
    });
  }

  submitForm() {
    if (this.getFormControl().valid) {
      this.dialogRef.close(this.getFormControl().value);
    }
  }
}
