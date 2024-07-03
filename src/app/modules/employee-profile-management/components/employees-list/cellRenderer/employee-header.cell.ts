import { Component } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EmployeeManagementService } from '../../../shared/services/employee-profile.service';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { WindowService } from 'src/app/shared/services/window.service';
/** Employee List Header Cell For Ag-grid table using for export lists */
export interface ICustomHeaderParams {
  menuIcon: string;
}

@Component({
  selector: 'em-pro-action-list',
  template: `
    <div class="header-excel" *ngIf="!this.params.displayName">
      <button mat-icon-button [matMenuTriggerFor]="menu" aria-label="Example icon-button with a menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportExcelList(getActivePage())">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-employees' | translate }}</span>
        </button>
      </mat-menu>
    </div>
  `,
})
export class ProfileHeaderCell implements IHeaderAngularComp {
  public accessTranslation = availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeList;
  public params!: IHeaderParams & ICustomHeaderParams;

  constructor(
    private employeeManagementService: EmployeeManagementService,
    private router: ActivatedRoute,
    private translate: TranslateService
  ) {}

  agInit(params: IHeaderParams & ICustomHeaderParams): void {
    this.params = params;
  }

  refresh(params: IHeaderParams) {
    return false;
  }

  exportExcelList(currentPageIndex: number) {
    this.employeeManagementService.exportExcelList(currentPageIndex).subscribe({
      next: res => {
        let fileName: string =
          currentPageIndex === 0
            ? this.translate.instant('employee-profile-management.employee-list.title')
            : currentPageIndex === 1
              ? this.translate.instant('employee-profile-management.employee-contact-list.title')
              : currentPageIndex === 2
                ? this.translate.instant('employee-profile-management.employee-insurance-ledger.title')
                : '';
        WindowService.exportExcelFile(res, fileName);
      },
    });
  }

  getActivePage(): number {
    const href: string = this.router.snapshot.url.toString();
    if (href.includes('employee-list')) return 0;
    else if (href.includes('employee-contact-list')) return 1;
    else if (href.includes('employee-insurance-ledger')) return 2;
    else return 0;
  }
}
