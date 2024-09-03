import { Component, Inject, OnInit, ViewChild, ElementRef } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { ExistingCategoryValidator } from 'src/app/shared/validators/checkNames.validator';
interface existingCategories {
  id: number;
  name: string;
  tasks: any[];
}

interface editedCategory {
  value: string;
  edit: boolean;
}
interface DialogData {
  existingCategories: existingCategories;
  editedCategory: editedCategory;
}
type Data = editedCategory | existingCategories[];
@Component({
  selector: 'add-category-dialog-user',
  templateUrl: './add-category.dialog.html',
  styleUrls: ['./add-category.dialog.scss'],
})
export class AddCategoryDialog implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;
  addCategoryFormGroup: UntypedFormGroup;
  editMode: boolean = false;
  @ViewChild('categoryName') categoryName: ElementRef<HTMLInputElement>;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    public dialogRef: MatDialogRef<AddCategoryDialog>,
    private fb: UntypedFormBuilder
  ) {}

  getFormControl() {
    return this.addCategoryFormGroup.get('categoryName') as UntypedFormControl;
  }

  ngOnInit(): void {
    console.log(this.editMode);
    this.initFormGroup(this.data);
    this.getFormControl().valueChanges.subscribe(value => {
      if (this.editMode) this.editMode = false;
      
      this.checkIfCategoryExists(value.replace(/\s+/g, ' ').trim());
    });
  }

  cancel() {
    this.dialogRef.close();
  }
  public isEditedCategory(data: Data): data is editedCategory {
    if (!data) return undefined;
    return (data as editedCategory).edit !== undefined;
  }
  private initFormGroup(data: DialogData) {
    // const existingCategoriesName = Array.isArray(data.existingCategories)
    //   ? data.existingCategories.map((category: existingCategories) => category.name.toLowerCase())
    //   : [];
    const categoryName = this.isEditedCategory(data.editedCategory) ? data.editedCategory.value : null;

    this.addCategoryFormGroup = this.fb.group({
      categoryName: [
        { value: categoryName, disabled: false },
        [
          Validators.required,
          control => FieldLengthValidator.maxNotRequired(control, 30),
          WhiteSpaceValidator.noWhiteSpace,
          // ExistingCategoryValidator(existingCategoriesName, data.editedCategory), // Add custom validator
        ],
      ],
    });
    // this.getFormControl().valueChanges.subscribe(value => {
    //   if (this.isEditedCategory(this.data.editedCategory)) {
    //     this.getFormControl().updateValueAndValidity();
    //   }
    // });
    if (data.editedCategory?.edit) {
      this.editMode = true;
    }
  }

  submitForm() {
    this.noWhiteSpace();
    if (this.getFormControl().valid) {
      this.dialogRef.close(this.getFormControl().value);
    }
  }
  noWhiteSpace(): void {
    const nameControl = this.getFormControl();
    let nameValue = nameControl.value;
    nameValue = nameValue.replace(/\s+/g, ' ').trim();
    nameControl.setValue(nameValue);
  }
  private checkIfCategoryExists(value: string) {
    if (Array.isArray(this.data.existingCategories)) {
      const existingCategoriesName = this.data.existingCategories.map(category => category.name.toLowerCase());
      const isExisting = existingCategoriesName.includes(value.trim().toLowerCase());

      if (isExisting) {
        this.getFormControl().setErrors({ nameAlreadyExist: true });
        this.getFormControl().markAsTouched();
      } else {
        this.getFormControl().setErrors(null);
        this.getFormControl().enable({ emitEvent: false });
      }
    }
  }
}
