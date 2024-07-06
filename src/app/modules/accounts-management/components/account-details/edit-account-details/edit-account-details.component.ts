import { Component, EventEmitter, OnInit, Output, Input } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { Account } from '../../../interfaces/account.interface';
import { AccountsService } from '../../../services/accounts.service';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
/**
 * Component for editing account details.
 */
@Component({
  selector: 'edit-account-details',
  templateUrl: './edit-account-details.component.html',
  styleUrls: ['../account-details.component.scss', './edit-account-details.component.scss'],
})
export class EditAccountDetailsComponent implements OnInit {
  /**
   * Event emitter for notifying changes in the edit mode.
   * @type {EventEmitter<boolean>}
   */
  @Output() editMode = new EventEmitter<boolean>();
  /**
   * Event emitter for notifying the updated account information.
   * @type {EventEmitter<Account>}
   */
  @Output() updatedAccount = new EventEmitter<Account>();

  @Input() accountDetails;
  @Input() account: Account;

  accessTranslation = availableRoutes.accountsManagement + '.' + availableRoutes.accountsList;
  accountForm: UntypedFormGroup;
  accountId: number;

  constructor(
    private fb: UntypedFormBuilder,
    private accountsService: AccountsService,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.accountId = +this.activatedRoute.snapshot.params['id'];
    this.accountForm = this.fb.group({
      bankName: [null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]],
      branchName: [null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]],
      accountName: [null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]],
      accountType: [null, [Validators.required]],
      accountNumber: [null, [Validators.required, NumberValidator.numberValidator]],
      categories: [null, [Validators.required]],
      use: [null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]],
      personInCharge: [null, [Validators.required]],
      summary: [null],
    });

    this.initFormDetails(this.account);
  }

  /**
   * Initializes the form with account details.
   * @param {Account} newAccountDetails - The updated account details.
   */
  initFormDetails(newAccountDetails: Account) {
    this.accountForm.patchValue(newAccountDetails);
    this.accountForm.patchValue({
      accountType: newAccountDetails.accountType.id,
      categories: newAccountDetails.categories.map(elm => elm.id),
      personInCharge: newAccountDetails.personInCharge.id,
    });
  }

  /**
   * Updates the account details with filling the categories and account data then trigger update Event Emitter to update the interface.
   */
  updateDetails() {
    this.accountsService.updateAccountDetails(this.accountId, this.accountForm.value).subscribe(res => {
      this.account = res.data;
      this.accountsService.transactionCategories = res.data.categories;
      this.updatedAccount.emit(res.data);
      this.editMode.emit(false);
    });
  }
}
