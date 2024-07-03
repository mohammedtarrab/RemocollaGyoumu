import { Component, ElementRef, ViewChild } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { TranslateService } from '@ngx-translate/core';
import { WindowService } from 'src/app/shared/services/window.service';
import { CompanyDepartmentService } from '../../services/company-department.service';
/** Custom Header Cell For Company Departments List */
export interface ICustomHeaderParams {
  menuIcon: string;
}

@Component({
  selector: 'app-custom-header',
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu menu-m16">
        <button mat-menu-item (click)="exportDepartmentList()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-title-list' | translate }}</span>
        </button>
      </mat-menu>
    </div>
  `,
  styles: [
    `
      ::ng-deep {
        .mat-menu-panel.menu-m16 {
          min-width: fit-content !important;
        }
      }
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
      .header-cell {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;
      }
    `,
  ],
})
export class HeaderCompanyDepartmentsCell implements IHeaderAngularComp {
  public componentParent;
  public accessTranslation = availableRoutes.companyDetailsManagement + '.' + availableRoutes.companyDepartment;
  public params!: IHeaderParams & ICustomHeaderParams;
  public cell?: ICellRendererParams;

  constructor(
    private companyDetailsService: CompanyDepartmentService,
    private translate: TranslateService
  ) {}

  agInit(params: IHeaderParams & ICustomHeaderParams): void {
    this.params = params;
    this.componentParent = this.params.context.componentParent;
  }

  refresh(params: IHeaderParams) {
    return false;
  }

  /** Expot Copmamy Department List */
  exportDepartmentList() {
    this.companyDetailsService.exportDepartmentList().subscribe((res: any) => {
      const fileName = this.translate.instant(this.accessTranslation + '.title-list');
      WindowService.exportExcelFile(res, fileName);
    });
  }
}
