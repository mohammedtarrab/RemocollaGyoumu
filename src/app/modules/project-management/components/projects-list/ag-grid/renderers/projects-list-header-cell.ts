import { Component } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { TranslateService } from '@ngx-translate/core';
import { WindowService } from 'src/app/shared/services/window.service';
import { M23ListsService } from 'src/app/modules/project-management/services/m23-lists.service';
import { permissions } from 'src/app/core/constants/permissions';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { Observable, map } from 'rxjs';

export interface ICustomHeaderParams {
  menuIcon: string;
}

@Component({
  selector: 'em-pro-action-list',
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportExcelList()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-projects-list' | translate }}</span>
        </button>
        <button *ngIf="hasPermission" mat-menu-item (click)="exportExcelListSummary()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-projects-list-summary' | translate }}</span>
        </button>
        <!-- <button mat-menu-item (click)="printList()">
          <mat-icon svgIcon="print"></mat-icon>
          <span>{{ accessTranslation + '.print' | translate }}</span>
        </button> -->
      </mat-menu>
    </div>
  `,
  styles: [
    `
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
export class ProjectsListHeaderCell implements IHeaderAngularComp {
  public accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsList;
  public params!: IHeaderParams & ICustomHeaderParams;
  hasPermission: any;

  constructor(
    private translate: TranslateService,
    public listsService: M23ListsService,
    public auth: AuthenticationService
  ) {}

  agInit(params: IHeaderParams & ICustomHeaderParams): void {
    this.params = params;
    this.checkPermission().subscribe(result => {
      this.hasPermission = result;
    });
  }

  refresh(params: IHeaderParams) {
    return false;
  }

  exportExcelList() {
    this.listsService.exportProjectsList().subscribe({
      next: res => {
        const fileName: string = this.translate.instant(this.accessTranslation + '.title-file-excel');
        WindowService.exportExcelFile(res, fileName);
      },
    });
  }
  exportExcelListSummary() {
    this.listsService.exportProjectsListSummary().subscribe({
      next: res => {
        const fileName: string = this.translate.instant(this.accessTranslation + '.title-file-excel-details');
        WindowService.exportExcelFile(res, fileName);
      },
    });
  }
  checkPermission(): Observable<boolean> {
    return this.auth.user.pipe(
      map(user => {
        return user?._permissions.includes(permissions.m23_view_all_project_list);
      })
    );
  }
}
