import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AccountCategory } from '../../interfaces/category.interfaces';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
/**
 * Angular component representing a dialog for adding or editing a category.
 */
@Component({
  selector: 'app-add-category-dialog',
  templateUrl: './add-category-dialog.component.html',
  styleUrls: ['./add-category-dialog.component.scss'],
})
export class AddCategoryDialogComponent implements OnInit {
  accessTranslation = `${availableRoutes.accountsManagement}.${availableRoutes.categoriesList}`;
  categoryForm: UntypedFormGroup;

  constructor(
    private fb: UntypedFormBuilder,
    public matDialogRef: MatDialogRef<AddCategoryDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public categoryData: AccountCategory
  ) {}

  ngOnInit(): void {
    this.categoryForm = this.fb.group({
      id: [null],
      color: [null, [Validators.required]],
      name: [null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]],
    });
    /** When we send a data to the dialog then we'll patch the recieved data directly to the dialog. */
    if (this.categoryData) {
      this.categoryForm.patchValue(this.categoryData);
    }
  }
}
