import { Component, EventEmitter, OnInit, Output, Input } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { Account } from '../../../interfaces/account.interface';
import { AccountsService } from '../../../services/accounts.service';
/**
 * Component only for viewing account details.
 */
@Component({
  selector: 'view-account-details',
  templateUrl: './view-account-details.component.html',
  styleUrls: ['../account-details.component.scss'],
})
export class ViewAccountDetailsComponent implements OnInit {
  /**
   * Event emitter for toggles the edit mode.
   * @type {EventEmitter<boolean>}
   */
  @Output() editMode = new EventEmitter<boolean>();
  @Input() account: Account;
  accessTranslation = availableRoutes.accountsManagement + '.' + availableRoutes.accountsList;
  constructor(public accountsService: AccountsService) {}

  ngOnInit(): void {}

  /**
   * Emits the editMode event when the user wants to edit the account.
   */
  editAccount() {
    if (!this.accountsService.isAccountDirector()) return;
    this.editMode.emit(true);
  }
}
