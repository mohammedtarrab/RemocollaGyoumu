import { Component, Input } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AccountType } from '../../../interfaces/account-type.interface';
import { AccountsService } from '../../../services/accounts.service';
import { AddAccountTypeDialogComponent } from '../../../shared/add-account-type-dialog/add-account-type-dialog.component';
/**
 * Angular component for managing account types.
 */
@Component({
  selector: 'app-account-type',
  templateUrl: './account-type.component.html',
  styleUrls: ['./account-type.component.scss'],
})
export class AccountTypeComponent {
  /**
   * Input property to set the list of account types.
   * @type {AccountType[]}
   */
  @Input('accountTypes') accountTypes: AccountType[];
  accessTranslation = availableRoutes.accountsManagement + '.' + availableRoutes.accountsSetting;

  constructor(
    private dialog: DialogService,
    public accountsService: AccountsService
  ) {}

  /**
   * Opens a dialog to add a new account type.
   */
  addAccountType() {
    if (!this.accountsService.isAccountDirector()) return;
    this.dialog
      .openDialog(AddAccountTypeDialogComponent, {
        width: '450px',
        height: '250px',
        panelClass: 'delete-dialog-custom',
      })
      .subscribe((data: AccountType) => {
        if (data) this.accountTypes.unshift(data);
      });
  }

  /**
   * Opens a dialog to edit an existing account type.
   * @param {number} id - The ID of the account type to edit.
   */
  editAccountType(id: number) {
    if (!this.accountsService.isAccountDirector()) return;
    this.dialog
      .openDialog(AddAccountTypeDialogComponent, {
        width: '450px',
        height: '250px',
        panelClass: 'delete-dialog-custom',
        data: { id, row: this.getRow(id) },
      })
      .subscribe(data => {
        if (data)
          this.accountsService.editAccountType(id, data).subscribe(res => {
            this.setRow(id, res.data);
          });
      });
  }

  /**
   * Opens a dialog to delete an existing account type.
   * @param {number} id - The ID of the account type to delete.
   * @param {number} index - The index of the account type in the list.
   */
  deleteAccountType(id: number, index: number) {
    if (!this.accountsService.isAccountDirector()) return;
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '500px',
        height: '250px',
        panelClass: 'delete-dialog-custom',
        data: { title: 'account-type', msg: 'delete-msg', nameToDelete: this.accountTypes[index].type },
      })
      .subscribe(res => {
        if (res === 'delete') {
          this.accountsService.deleteAccountType(id).subscribe(() => {
            this.accountTypes.splice(index, 1);
          });
        }
      });
  }

  /**
   * Retrieves a specific account type by ID.
   * @param {number} id - The ID of the account type to retrieve.
   * @returns {AccountType} - The account type with the specified ID.
   */
  getRow(id: number): AccountType {
    return this.accountTypes.find(maker => maker.id === id);
  }

  /**
   * Sets the data for a specific account type in the list.
   * @param {number} id - The ID of the account type to update.
   * @param {AccountType} data - The updated data for the account type.
   */
  setRow(id: number, data: AccountType): void {
    this.accountTypes.find((maker, i) => {
      if (maker.id === id) this.accountTypes[i] = data;
    });
  }
}
