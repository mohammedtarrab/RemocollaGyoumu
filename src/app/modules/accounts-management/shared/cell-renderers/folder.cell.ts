import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { AccountsService } from 'src/app/modules/accounts-management/services/accounts.service';
/** View folder icon to Link with folder in M32 (Not implemented yet). */
@Component({
  template: `
    <button
      mat-stroked-button
      color="green"
      (click)="linkWithFolder()"
      matTooltipPosition="above"
      [matTooltip]="!accountsService.isAccountManager() ? ('permission-needed' | translate) : null"
      [ngClass]="{ 'custom-disabled-button': !accountsService.isAccountManager() }">
      <mat-icon *ngIf="cell.data.folder === 0" svgIcon="folder_icon"></mat-icon>
    </button>
  `,
  styles: [
    `
      .mat-icon {
        scale: 1.1;
      }
    `,
  ],
})
export class FolderCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;

  constructor(public accountsService: AccountsService) {}

  ngOnInit(): void {}

  /** Use it when you want to link with folder.
   * Availble only for AccountManager role.
   */
  linkWithFolder() {
    if (!this.accountsService.isAccountManager()) return;
  }

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
}
