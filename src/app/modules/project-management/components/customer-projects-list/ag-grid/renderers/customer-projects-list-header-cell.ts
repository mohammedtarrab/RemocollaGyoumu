import { Component } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { TranslateService } from '@ngx-translate/core';
import { WindowService } from 'src/app/shared/services/window.service';
import { M23ListsService } from 'src/app/modules/project-management/services/m23-lists.service';
/**
 * Component for displaying the header actions (exportExcelList) for customer projects list
 */
export interface ICustomHeaderParams {
  menuIcon: string;
}

@Component({
  selector: 'em-pro-action-list',
  template: `
    <div class="header-excel" *ngIf="!this.params.displayName">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu-m23">
        <button mat-menu-item (click)="exportExcelList()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-customer-projects-list' | translate }}</span>
        </button>
      </mat-menu>
    </div>
  `,
  styles: [
    `
      ::ng-deep {
        .mat-menu-panel.menu-m23 {
          min-width: fit-content !important;
        }
      }
      .sort-icon {
        height: 10px !important;
        line-height: 10px !important;
      }
      .drop-icon {
        cursor: pointer;
      }
      .header-cell {
        display: flex !important;
        align-items: center !important;
        justify-content: center;
      }
    `,
  ],
})
export class CustomerProjectsListHeaderCell implements IHeaderAngularComp {
  public accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsList;
  public params!: IHeaderParams & ICustomHeaderParams;

  constructor(
    private translate: TranslateService,
    public listsService: M23ListsService
  ) {}

  agInit(params: IHeaderParams & ICustomHeaderParams): void {
    this.params = params;
  }

  refresh(params: IHeaderParams) {
    return false;
  }
  
  /** Export Excel List of Customer Projects List */
  exportExcelList() {
    this.listsService.exportCustomerProjectsList().subscribe({
      next: res => {
        const fileName: string = this.translate.instant(this.accessTranslation + '.customer-projects-list');
        WindowService.exportExcelFile(res, fileName);
      },
    });
  }
}
