import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';

@Component({
  selector: 'edit-customer-category-dialog-user',
  templateUrl: './edit-customer-category.dialog.html',
  styleUrls: ['./edit-customer-category.dialog.scss'],
})
export class EditCustomerCategoryDialog implements OnInit {
  editCustomerCategoryFormGroup: FormGroup;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<EditCustomerCategoryDialog>,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
  }

  private initFormGroup() {
    this.editCustomerCategoryFormGroup = this.fb.group({
      name: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          control => FieldLengthValidator.max(control, 20, false),
        ],
      ],
    });
  }

  private updateFormGroup() {
    this.editCustomerCategoryFormGroup.patchValue({ ...this.data });
  }

  cancel() {
    this.dialogRef.close();
  }

  save() {
    if (!this.editCustomerCategoryFormGroup.valid) {
      this.editCustomerCategoryFormGroup.get('name').markAsTouched();
      return;
    }
    this.dialogRef.close(this.editCustomerCategoryFormGroup.value);
  }
}
