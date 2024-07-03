import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { AccountCategory } from '../../interfaces/category.interfaces';
/**
 * Angular component representing a dialog for adding or editing a transaction (Main + Sub).
 */
@Component({
  selector: 'app-add-transaction-dialog',
  templateUrl: './add-transaction-dialog.component.html',
  styleUrls: ['./add-transaction-dialog.component.scss'],
})
export class AddTransactionDialogComponent implements OnInit {
  accessTranslation = `${availableRoutes.accountsManagement}.${availableRoutes.accountsList}`;
  transactionForm: UntypedFormGroup;
  categories: AccountCategory[];

  /**
   * Getter for the date form group within the transaction form.
   * @type {UntypedFormGroup}
   */
  get date() {
    return this.transactionForm.get('date') as UntypedFormGroup;
  }
  constructor(
    private fb: UntypedFormBuilder,
    public matDialogRef: MatDialogRef<AddTransactionDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.transactionForm = this.fb.group({
      date: this.fb.group({
        year: [null, [Validators.required]],
        month: [null, [Validators.required]],
        day: [null, [Validators.required]],
      }),
      isPayments: [false],
      amount: [
        null,
        [Validators.required, NumberValidator.numberValidator, Validators.max(10000000000), Validators.min(1)],
      ],
      categoryId: [null, [Validators.required]],
      consumptionTax: [null, [Validators.required]],
      summary: [null, [Validators.required]],
    });

    /** Check if transaction data is available and populate the transaction form accordingly. */
    if (this.data.transaction) {
      /** Extract transaction details from the data. */
      const trans = this.data.transaction;
      /** Split the date string into an array.*/
      const date: string[] = trans.date.split('-');
      /** Patch the entire transaction form with the transaction data. */
      this.transactionForm.patchValue(trans);
      /**
       * Patch specific values for certain form controls:
       * - categoryId: Extracted from the first category in the transaction's categories array.
       * - isPayments: Determine the value based on isMain and the isPayments property of the transaction.
       * - date: Extract year, month, and day from the split date array.
       */
      this.transactionForm.patchValue({
        categoryId: trans.categories[0].id,
        isPayments:
          (trans.isPayments === 0 || trans.isPayments === false) && this.data.isMain
            ? false
            : (trans.isPayments === 1 || trans.isPayments === true) && this.data.isMain
              ? true
              : null,
        date: {
          year: +date[0],
          month: +date[1],
          day: +date[2],
        },
      });
    }

    /** check if the transactions is Main or Sub to add isPayments field*/
    if (this.data.isMain) this.transactionForm.get('isPayments').addValidators([Validators.required]);
    if (!this.data.isMain) this.transactionForm.get('isPayments').setValue(null);
  }
}
