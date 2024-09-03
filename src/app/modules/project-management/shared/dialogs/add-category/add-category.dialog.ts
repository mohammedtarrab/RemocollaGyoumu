import { Component, Inject, OnInit, ViewChild, ElementRef } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { ExistingCategoryValidator } from 'src/app/shared/validators/checkNames.validator';
interface categories {
  id: number;
  name: string;
  tasks: any[];
}

interface editCategory {
  value: string;
  edit: boolean;
}

type Data = editCategory | categories[];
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
    @Inject(MAT_DIALOG_DATA) public data: Data,
    public dialogRef: MatDialogRef<AddCategoryDialog>,
    private fb: UntypedFormBuilder
  ) {}

  getFormControl() {
    return this.addCategoryFormGroup.get('categoryName') as UntypedFormControl;
  }

  ngOnInit(): void {
    this.initFormGroup();
    // this.getFormControl().valueChanges.subscribe(value => {
    //   this.checkIfCategoryExists(value);
    // });
    // this.updateFormGroup();
  }

  cancel() {
    this.dialogRef.close();
  }
  public isEditedCategory(data: Data): data is editCategory {
    return (data as editCategory).edit !== undefined;
  }
  private initFormGroup() {
    const existingCategoriesName = Array.isArray(this.data)
      ? this.data.map((category: categories) => category.name.toLowerCase())
      : [];

    const categoryName = this.isEditedCategory(this.data) ? this.data.value : null;

    this.addCategoryFormGroup = this.fb.group({
      categoryName: [
        { value: categoryName, disabled: false },
        [
          Validators.required,
          control => FieldLengthValidator.maxNotRequired(control, 30),
          WhiteSpaceValidator.noWhiteSpace,
          ExistingCategoryValidator(existingCategoriesName), // Add custom validator
        ],
      ],
    });
  }

  submitForm() {
    if (this.getFormControl().valid) {
      this.dialogRef.close(this.getFormControl().value);
    }
  }
  // private checkIfCategoryExists(value: string) {
  //   if (Array.isArray(this.data)) {
  //     const existingCategoriesName = this.data.map(category => category.name.toLowerCase());
  //     const isExisting = existingCategoriesName.includes(value.trim().toLowerCase());

  //     if (isExisting) {
  //       this.getFormControl().setErrors({ nameAlreadyExist: true });
  //       this.getFormControl().markAsTouched();
  //     } else {
  //       this.getFormControl().setErrors(null);
  //       this.getFormControl().enable({ emitEvent: false });
  //     }
  //   }
  // }
}
