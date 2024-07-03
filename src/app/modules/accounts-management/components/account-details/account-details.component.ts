import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { Account } from '../../interfaces/account.interface';
import { metaPaginate } from '../../interfaces/transaction.interface';
import { AccountsService } from '../../services/accounts.service';
import { AddTransactionDialogComponent } from '../../shared/add-transaction-dialog/add-transaction-dialog.component';
/**
 * Component for displaying and managing details of a specific account.
 */
@Component({
  selector: 'app-account-details',
  templateUrl: './account-details.component.html',
  styleUrls: ['./account-details.component.scss'],
})
export class AccountDetailsComponent implements OnInit {
  accessTranslation = availableRoutes.accountsManagement + '.' + availableRoutes.accountsList;
  /** Flag indicating whether the edit mode is active. */
  editMode: boolean;
  accountDetails;
  account: Account;
  meta: metaPaginate;
  /** Current page number. */
  page: number = 1;
  transactionId: number;

  constructor(
    public location: Location,
    public accountsService: AccountsService,
    private activatedRoute: ActivatedRoute,
    private dialog: DialogService
  ) {}

  ngOnInit(): void {
    this.transactionId = +this.activatedRoute.snapshot.params['id'];
    this.getAccountDetails();
  }

  /**
   * Opens a dialog to add a new main transaction and subscribes to the result.
   */
  addMainTransaction() {
    this.dialog
      .openDialog(AddTransactionDialogComponent, {
        height: '70vh',
        width: '40vw',
        data: { categories: this.account.categories, isMain: true },
      })
      .subscribe(newMainTransData => {
        if (newMainTransData)
          this.accountsService.addNewMainTransaction(this.transactionId, newMainTransData, this.page).subscribe({
            next: res => {
              this.meta = res.meta;
              this.accountDetails = { ...this.accountDetails, mainTransaction: res.mainTransaction };
            },
          });
      });
  }

  /**
   * Retrieves account details.
   */
  getAccountDetails() {
    this.accountsService.getAccountDetails(this.transactionId, this.page).subscribe(res => {
      this.accountDetails = res.data;
      this.account = res.data.account;
      this.meta = res.meta;
      this.accountsService.transactionCategories = res.data.account.categories;
    });
  }

  /**
   * Handles pagination changes and fetches the corresponding account details.
   * @param {any} e - The pagination event.
   */
  handlePaginate(e) {
    this.page = e;
    this.getAccountDetails();
  }

  /**
   * Changes the edit mode status.
   * @param {boolean} status - The status of the edit mode.
   */
  changeMode(status: boolean) {
    this.editMode = status;
  }

  /**
   * Handles the update of the account details.
   * @param {any} data - The updated account data.
   */
  handleUpdateAccount(data) {
    this.account = data;
  }
}
