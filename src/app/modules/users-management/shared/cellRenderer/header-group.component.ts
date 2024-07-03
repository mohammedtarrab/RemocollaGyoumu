import { Component } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UsersManagementService } from '../../users-management.service';

import { TranslateService } from '@ngx-translate/core';
import { WindowService } from 'src/app/shared/services/window.service';

export interface ICustomHeaderParams {
  menuIcon: string;
}

@Component({
  selector: 'app-custom-header',
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu" aria-label="Example icon-button with a menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportGroupsList()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslationGroups + '.export-groups' | translate }}</span>
        </button>
        <!-- <button mat-menu-item (click)="printGroupsList()">
          <mat-icon svgIcon="print"></mat-icon>
          <span>{{ accessTranslation + '.print' | translate }}</span>
        </button> -->
      </mat-menu>
    </div>
  `,
  styles: [
    `
      :host {
        display: flex;
        align-items: center;
      }
      .header-excel {
        width: 100% !important;
        display: flex !important;
        align-items: center !important;
        justify-content: flex-end !important;
      }
      .sort-icon {
        height: 10px !important;
        line-height: 10px !important;
      }
      .header-cell {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;
      }
    `,
  ],
})
export class HeaderGroupCell implements IHeaderAngularComp {
  public accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.usersList;
  public accessTranslationGroups = availableRoutes.usersManagement + '.' + availableRoutes.groupList;
  public params!: IHeaderParams & ICustomHeaderParams;
  public cell?: ICellRendererParams;

  constructor(private usersManagementService: UsersManagementService, private translate: TranslateService) {}

  agInit(params: IHeaderParams & ICustomHeaderParams): void {
    this.params = params;
  }

  next() {
    alert('clicked');
  }

  refresh(params: IHeaderParams) {
    return false;
  }

  exportGroupsList() {
    this.usersManagementService.exportGroupsList().subscribe((res: any) => {
      const fileName = this.translate.instant(this.accessTranslationGroups + '.title');
      WindowService.exportExcelFile(res, fileName);
    });
  }

  printGroupsList() {
    this.usersManagementService.printGroupsList().subscribe(res => {});
  }
}
