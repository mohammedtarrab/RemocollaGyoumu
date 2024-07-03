import { Component, OnInit } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AccountType } from '../../interfaces/account-type.interface';
import { AccountsService } from '../../services/accounts.service';
/**
 * Angular component for managing accounts settings.
 * This component allows Accounts Manager to view and manage account types in the settings.
 */
@Component({
  selector: 'app-accounts-setting',
  templateUrl: './accounts-setting.component.html',
  styleUrls: ['./accounts-setting.component.scss'],
})
export class AccountsSettingComponent implements OnInit {
  accessTranslation = availableRoutes.accountsSetting;
  accountTypes: AccountType[];
  constructor(private accountsService: AccountsService) {}

  ngOnInit(): void {
    this.getSettings();
  }

  /**
   * Retrieves account settings from the service.
   */
  getSettings() {
    this.accountsService.getAccountsSetting().subscribe(res => {
      this.accountTypes = res.data;
    });
  }
}
