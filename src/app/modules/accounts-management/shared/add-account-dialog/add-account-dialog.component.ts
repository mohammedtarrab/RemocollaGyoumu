import { Component, Inject, OnInit } from '@angular/core';
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { AccountsService } from '../../services/accounts.service';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';
/**
 * Angular component representing a dialog for adding accounts.
 */
@Component({
  selector: 'app-add-account-dialog',
  templateUrl: './add-account-dialog.component.html',
  styleUrls: ['./add-account-dialog.component.scss'],
})
export class AddAccountDialogComponent implements OnInit {
  accessTranslation = `${availableRoutes.accountsManagement}.${availableRoutes.accountsList}`;
  /**
   * Form group representing the account form.
   */
  accountForm: UntypedFormGroup;
  /**
   * Status of the account form.
   * @type {string}
   */
  status: 'loading' | 'done' | 'init' = 'init';

  constructor(
    private accountsService: AccountsService,
    private fb: UntypedFormBuilder,
    public matDialogRef: MatDialogRef<AddAccountDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data
  ) {}

  ngOnInit(): void {
    this.accountForm = this.fb.group({
      bankName: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          (control: AbstractControl) => FieldLengthValidator.max(control, 128),
        ],
      ],
      branchName: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          (control: AbstractControl) => FieldLengthValidator.max(control, 128),
        ],
      ],
      accountName: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          (control: AbstractControl) => FieldLengthValidator.max(control, 128),
        ],
      ],
      accountType: [null, [Validators.required]],
      accountNumber: [
        null,
        [Validators.required, NumberValidator.numberValidator, Validators.max(10000), WhiteSpaceValidator.noWhiteSpace],
      ],
      categories: [null, Validators.required],
      use: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          (control: AbstractControl) => FieldLengthValidator.max(control, 128),
        ],
      ],
      personInCharge: [null, [Validators.required]],
      summary: [
        null,
        [WhiteSpaceValidator.noWhiteSpace, (control: AbstractControl) => FieldLengthValidator.max(control, 128)],
      ],
    });

    /**
     * Observes changes in the 'accountNumber' form control value and performs Unique validation.
     * @param {number} res - The updated value of the 'accountNumber'.
     */
    this.accountForm
      .get('accountNumber')
      .valueChanges.pipe(
        map(res => {
          this.status = 'loading';
          return res;
        }),
        debounceTime(500),
        distinctUntilChanged()
      )
      .subscribe(res => {
        if (isNaN(+res) || res == '') {
          this.status = 'init';
          return;
        }
        this.accountsService.numberValidate(res).subscribe({
          next: res => {
            this.status = 'done';
            if (this.accountForm.get('accountNumber').hasError('shouldUnique'))
              this.accountForm.get('accountNumber').setErrors({ shouldUnique: null });
          },
          error: error => {
            this.accountForm.get('accountNumber').setErrors({ shouldUnique: true });
            this.accountForm.get('accountNumber').markAsTouched();
            this.status = 'init';
          },
        });
      });
  }

  /**
   * Saves the account form data by calling the 'addNewAccount' method of the 'AccountsService'.
   * @memberof AddAccountDialogComponent
   */
  save(): void {
    this.accountsService.addNewAccount(this.accountForm.value).subscribe(res => {
      /** Send the added account with dialog data to subscribe on it in dilaog */
      this.matDialogRef.close(res);
    });
  }

  /**
   * Gets the form control by name from the 'accountForm'.
   * @param {string} name - The name of the form control.
   * @returns {AbstractControl} - The form control.
   */
  getControl(name: string): AbstractControl {
    return this.accountForm.get(name);
  }
}
