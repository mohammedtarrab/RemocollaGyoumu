import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AccountType } from '../../interfaces/account-type.interface';
import { AccountsService } from '../../services/accounts.service';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
/**
 * Angular component representing a dialog for adding or editing an account type.
 */
@Component({
  selector: 'app-add-account-type-dialog',
  templateUrl: './add-account-type-dialog.component.html',
  styleUrls: ['./add-account-type-dialog.component.scss'],
})
export class AddAccountTypeDialogComponent implements OnInit {
  form: UntypedFormGroup;
  accessTranslation = availableRoutes.accountsManagement + '.' + availableRoutes.accountsSetting;
  existRow: AccountType;

  constructor(
    private fb: UntypedFormBuilder,
    public dialogRef: MatDialogRef<AddAccountTypeDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private accountsService: AccountsService
  ) {
    this.existRow = this.data?.row;
  }

  ngOnInit(): void {
    this.buildForm();
  }

  /**
   * Builds the form for the account type.
   */
  buildForm() {
    this.form = this.fb.group({
      id: [this.existRow ? this.existRow?.id : null],
      type: [this.existRow ? this.existRow?.type : null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]],
    });
  }

  /**
   * Gets the value of a form field by name.
   * @param {string} name - The name of the form field.
   * @returns {*} - The value of the form field.
   */
  getField(name: string): any {
    return this.form?.get(name)?.value;
  }

  /**
   * Handles the form submission. Adds or updates an account type based on the existence of the row.
   */
  onSubmit(): void {
    if (!this.existRow)
      this.accountsService.addAccountType(this.form.value).subscribe(res => {
        this.dialogRef.close(res.data);
      });
    else this.dialogRef.close(this.form.value);
  }

  /**
   * Handles the cancellation of the dialog.
   */
  cancel(): void {
    this.dialogRef.close();
  }
}
