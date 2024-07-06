import { Injectable } from '@angular/core';
import { GridApi } from 'ag-grid-community';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { permissions } from 'src/app/core/constants/permissions';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { AccountType } from '../interfaces/account-type.interface';
import { Account } from '../interfaces/account.interface';
import { AccountCategory } from '../interfaces/category.interfaces';
import { Transaction } from '../interfaces/transaction.interface';
import { BehaviorSubject } from 'rxjs';
/**
 * Service responsible for managing accounts-related data, including main transactions,
 * subtransactions, categories, and account types.
 */
@Injectable({
  providedIn: 'root',
})
export class AccountsService {
  /**
   * BehaviorSubject for Main transaction metadata.
   * @type {BehaviorSubject<any>}
   */
  mainMeta = new BehaviorSubject<any>(null);
  /**
   * BehaviorSubject for Subtransaction metadata.
   * @type {BehaviorSubject<any>}
   */
  subMeta = new BehaviorSubject<any>(null);
  /**
   * URL for account-related API endpoint.
   * @type {string}
   */
  accountUrl: string = 'account-management/account';
  /**
   * URL for category-related API endpoint.
   * @type {string}
   */
  categoriesUrl: string = 'account-management/m31-category';
  /**
   * URL for Main transaction-related API endpoint.
   * @type {string}
   */
  transactionUrl: string = this.accountUrl + '-transaction';
  /**
   * URL for account type-related API endpoint.
   * @type {string}
   */
  accountTypeUrl: string = this.accountUrl + '-type';
  /**
   * Array to store transaction categories.
   * @type {AccountCategory[]}
   */
  transactionCategories: AccountCategory[];
  /**
   * Reference to the Ag-Grid API used for storing grid status for specific table Ag-Grid to use it from many places.
   * @type {GridApi}
   */
  gridApi: GridApi;
  /**
   * Variable to store the amount for avoid losing values and add/minus from it from the actions cells in Subtransactions list.
   * @type {number}
   */
  amount: number;
  /**
   * Variable to store the current balance for avoid losing values and add/minus from it from the actions cells in Subtransactions list.
   * @type {number}
   */
  currentBalance: number;
  /**
   * Variable to manage the current page for the main transaction list.
   * @type {number}
   */
  transactionsListCurrentPage: number = 1;

  /**
   * Variable to manage the current page for the subtransaction list.
   * @type {number}
   */
  subTransactionsListCurrentPage: number = 1;

  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService,
    private auth: AuthenticationService
  ) {}

  // ! Account List ! //
  /**
   * Retrieves a list of accounts with optional filtering.
   * @param {number} page - The page number.
   * @param {any} [filterObj] - Optional filtering parameters.
   * @returns {Observable<any>} Observable containing the accounts list.
   */
  getAccountsList(page: number, filterObj?: any) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(this.accountUrl, (qs: QueryStringParameters) => {
      for (let key in filterObj) {
        if (filterObj[key]) {
          qs.push(`filter[${key}]`, `${filterObj[key]}`);
        }
      }
      qs.push('page', page);
    });
    return this.apiHttpService.get(url);
  }

  /**
   * Adds a new account.
   * @param {Account} newAccountData - The data for the new account.
   * @returns {Observable<any>} Observable containing the result of the operation.
   */
  addNewAccount(newAccountData: Account) {
    const url = this.apiEndpointsService.createUrl(this.accountUrl);
    return this.apiHttpService.post(url, newAccountData);
  }

  /**
   * Retrieves details of a specific account.
   * @param {number} id - The ID of the account.
   * @param {number} page - The page number.
   * @returns {Observable<any>} Observable containing the account details.
   */
  getAccountDetails(id: number, page: number) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      `${this.accountUrl}/${id}`,
      (qs: QueryStringParameters) => {
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * Updates details of a specific account.
   * @param {number} id - The ID of the account.
   * @param {Account} updatedAccountsDetails - The updated account details.
   * @returns {Observable<any>} Observable containing the result of the operation.
   */
  updateAccountDetails(id: number, updatedAccountsDetails: Account) {
    const url = this.apiEndpointsService.createUrlWithPathVariables(this.accountUrl, [id]);
    return this.apiHttpService.put(url, updatedAccountsDetails);
  }

  /**
   * Deletes a specific account.
   * @param {number} id - The ID of the account to be deleted.
   * @returns {Observable<any>} Observable containing the result of the operation.
   */
  deleteAccount(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables(this.accountUrl, [id]);
    return this.apiHttpService.delete(url);
  }

  // ! Main Transaction ! //
  /**
   * Adds a new main transaction for the specified account.
   * @param id - The ID of the account for which the main transaction is added.
   * @param newMainTransaction - The data of the new main transaction.
   * @param page - The current page for pagination.
   * @returns An observable representing the HTTP POST request.
   */
  addNewMainTransaction(id: number, newMainTransaction: Transaction, page) {
    const url = this.apiEndpointsService.createUrl(
      `${this.transactionUrl}/account/${id}?page=${this.transactionsListCurrentPage}`
    );
    return this.apiHttpService.post(url, newMainTransaction);
  }

  /**
   * Updates the details of a main transaction.
   * @param id - The ID of the main transaction to be updated.
   * @param updatedMainTransaction - The updated data for the main transaction.
   * @returns An observable representing the HTTP PUT request.
   */
  updateMainTransaction(id: number, updatedMainTransaction: Transaction) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      this.transactionUrl + '/main-transaction/' + id,
      (qs: QueryStringParameters) => {
        qs.push('page', this.transactionsListCurrentPage);
      }
    );
    return this.apiHttpService.put(url, updatedMainTransaction, this.transactionsListCurrentPage);
  }

  /**
   * Changes the status of a main transaction.
   * @param id - The ID of the main transaction for which the status is changed.
   * @param status - The new status for the main transaction (1 | 2 | 3).
   * @returns An observable representing the HTTP POST request.
   */
  changeTransactionStatus(id: number, status: 1 | 2 | 3) {
    const url = this.apiEndpointsService.createUrlWithPathVariables(this.transactionUrl, [id, 'change-status']);
    return this.apiHttpService.post(url, { status });
  }

  /**
   * Deletes a main transaction.
   * @param id - The ID of the main transaction to be deleted.
   * @param isDel - A flag indicating whether to decrement the current page after deletion.
   * @returns An observable representing the HTTP DELETE request.
   */
  deleteTransaction(id: number, isDel: boolean = false) {
    isDel ? +this.transactionsListCurrentPage-- : '';
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      this.transactionUrl + '/main-transaction/' + id,
      (qs: QueryStringParameters) => {
        qs.push('page', this.transactionsListCurrentPage);
      }
    );
    return this.apiHttpService.delete(url);
  }

  // ! Sub Transaction ! //

  /**
   * Retrieves the list of sub transactions for a main transaction.
   * @param transId - The ID of the main transaction for which sub transactions are retrieved.
   * @param page - The current page for pagination.
   * @returns An observable representing the HTTP GET request.
   */
  getSubTransactions(transId: number, page: number) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      this.transactionUrl + '/' + transId,
      (qs: QueryStringParameters) => {
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * Adds a new sub transaction for a main transaction.
   * @param id - The ID of the main transaction for which the sub transaction is added.
   * @param newSubTransaction - The data of the new sub transaction.
   * @returns An observable representing the HTTP POST request.
   */
  addNewSubTransaction(id: number, newSubTransaction: Transaction) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      `${this.transactionUrl}/main-transaction/${id}`,
      (qs: QueryStringParameters) => {
        qs.push('page', this.subTransactionsListCurrentPage);
      }
    );
    return this.apiHttpService.post(url, newSubTransaction);
  }

  /**
   * Deletes a sub transaction.
   * @param id - The ID of the sub transaction to be deleted.
   * @param isDel - A flag indicating whether to decrement the current page after deletion.
   * @returns An observable representing the HTTP DELETE request.
   */
  deleteSubTransaction(id: number, isDel: boolean = false) {
    isDel ? +this.subTransactionsListCurrentPage-- : '';
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      `${this.transactionUrl}/sub-transaction/${id}`,
      (qs: QueryStringParameters) => {
        qs.push('page', this.subTransactionsListCurrentPage);
      }
    );
    return this.apiHttpService.delete(url);
  }

  //
  //Categories List
  //
  getCategoriesList(page: number) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      this.categoriesUrl,
      (qs: QueryStringParameters) => {
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * Updates the details of a sub transaction.
   * @param id - The ID of the sub transaction to be updated.
   * @param updatedSubTransaction - The updated data for the sub transaction.
   * @returns An observable representing the HTTP PUT request.
   */
  updateSubTransaction(id: number, updatedSubTransaction: Transaction) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      `${this.transactionUrl}/sub-transaction/${id}`,
      (qs: QueryStringParameters) => {
        qs.push('page', this.subTransactionsListCurrentPage);
      }
    );
    return this.apiHttpService.put(url, updatedSubTransaction);
  }

  /**
   * Adds a new category.
   * @param newCategory - The data of the new category.
   * @returns An observable representing the HTTP POST request.
   */
  addNewCategory(newCategory: AccountCategory) {
    const url = this.apiEndpointsService.createUrl(this.categoriesUrl);
    return this.apiHttpService.post(url, newCategory);
  }

  /**
   * Updates the details of a category.
   * @param id - The ID of the category to be updated.
   * @param updatedCategoryData - The updated data for the category.
   * @returns An observable representing the HTTP PUT request.
   */
  updateCategory(id: number, updatedCategoryData: AccountCategory) {
    const url = this.apiEndpointsService.createUrlWithPathVariables(this.categoriesUrl, [id]);
    return this.apiHttpService.put(url, updatedCategoryData);
  }

  /**
   * Deletes a category.
   * @param id - The ID of the category to be deleted.
   * @returns An observable representing the HTTP DELETE request.
   */
  deleteCategory(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables(this.categoriesUrl, [id]);
    return this.apiHttpService.delete(url);
  }

  // ! Accounts Settings ! //
  /**
   * Retrieves the account settings.
   * @returns An observable representing the HTTP GET request.
   */
  getAccountsSetting() {
    const url = this.apiEndpointsService.createUrl(this.accountTypeUrl);
    return this.apiHttpService.get(url);
  }

  /**
   * Adds a new account type.
   * @param newAccountType - The data of the new account type.
   * @returns An observable representing the HTTP POST request.
   */
  addAccountType(newAccountType: AccountType) {
    const url = this.apiEndpointsService.createUrl(this.accountTypeUrl);
    return this.apiHttpService.post(url, newAccountType);
  }

  /**
   * Edits the details of an account type.
   * @param id - The ID of the account type to be edited.
   * @param updatedAccountType - The updated data for the account type.
   * @returns An observable representing the HTTP PUT request.
   */
  editAccountType(id: number, updatedAccountType: AccountType) {
    const url = this.apiEndpointsService.createUrlWithPathVariables(this.accountTypeUrl, [id]);
    return this.apiHttpService.put(url, updatedAccountType);
  }

  /**
   * Deletes an account type.
   * @param id - The ID of the account type to be deleted.
   * @returns An observable representing the HTTP DELETE request.
   */
  deleteAccountType(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables(this.accountTypeUrl, [id]);
    return this.apiHttpService.delete(url);
  }

  // ! Excel Lists ! //
  /**
   * Exports the list of accounts to an Excel file.
   * @returns An observable representing the HTTP GET request with a blob response.
   */
  exportAccountsExcelList() {
    const url = this.apiEndpointsService.createUrlWithPathVariables(this.accountUrl, ['export-account']);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  /**
   * Exports the list of main transactions for a specific account to an Excel file.
   * @param accountId - The ID of the account for which the main transactions are exported.
   * @returns An observable representing the HTTP GET request with a blob response.
   */
  exportTransactionExcelList(accountId: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('account-management/mainTransaction', [
      'export-mainTransaction',
      accountId,
    ]);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  /**
   * Exports the list of sub transactions for a specific main transaction to an Excel file.
   * @param mainTransactionId - The ID of the main transaction for which sub transactions are exported.
   * @returns An observable representing the HTTP GET request with a blob response.
   */
  exportSubTransactionExcelList(mainTransactionId: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('account-management/subTransaction', [
      'export-subTransaction',
      mainTransactionId,
    ]);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  //
  // Roles & Permissions
  //

  /**
   * Checks if the user has the AccountDirector role.
   * @returns A boolean indicating whether the user has the permission.
   */
  isAccountDirector() {
    return this.auth.checkPermission(permissions.m31_add_account);
  }

  /**
   * Checks if the user has the AccountManager role.
   * @returns A boolean indicating whether the user has the permission.
   */
  isAccountManager() {
    return this.auth.checkPermission(permissions.m31_add_main_transaction);
  }

  /**
   * Checks if the user has the TaxAccountant role.
   * @returns A boolean indicating whether the user has the permission.
   */
  isTaxAccountant() {
    return this.auth.checkPermission(permissions.m31_change_main_transaction_status);
  }

  /**
   * Validates an account number.
   * @param number - The account number to be validated.
   * @returns An observable representing the HTTP POST request.
   */
  numberValidate(number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('account-management', ['account', 'check-account']);
    return this.apiHttpService.post(
      url,
      { accountNumber: number },
      {
        headers: { skip: 'true' },
      }
    );
  }
}
