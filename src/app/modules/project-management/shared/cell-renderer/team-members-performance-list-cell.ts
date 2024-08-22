import { Component, ElementRef, ViewChild } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { WindowService } from 'src/app/shared/services/window.service';
import { M23ListsService } from '../../services/m23-lists.service';

@Component({
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportTeamMembersPerformanceList()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-team-members-performance-list' | translate }}</span>
        </button>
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
export class TeamMembersPerformanceListHeaderCell implements IHeaderAngularComp {
  @ViewChild('takeInput', { static: false }) InputVar: ElementRef;
  public componentParent;
  public accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.teamMembersPerformanceList;
  public params;
  public cell?: ICellRendererParams;
  constructor(private translate: TranslateService, private m23ListsService: M23ListsService) {}

  agInit(params: IHeaderParams<any>): void {
    this.params = params;
    this.componentParent = this.params.context.componentParent;
  }
  rowData = [];

  refresh(params: IHeaderParams) {
    return false;
  }

  exportTeamMembersPerformanceList() {
    this.m23ListsService.exportTeamMembersPerformanceListExcel().subscribe({
      next: res => {
        const fileName: string = this.translate.instant(this.accessTranslation + '.title');
        WindowService.exportExcelFile(res, fileName);
      },
    });
    // this.m23ListsService.exportTeamMembersPerformanceListExcel().subscribe({
    //   next: res => {
    //     const fileName: string = this.translate.instant('accounts-management.accounts-list.title');
    //     WindowService.exportExcelFile(res, fileName);
    //   },
    // });
  }
}
