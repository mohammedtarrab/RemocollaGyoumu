import { Component, ViewChild, ElementRef } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IHeaderAngularComp, IHeaderGroupAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderGroupParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CertificateManagementService } from '../../services/certificate-management.service';
import { WindowService } from 'src/app/shared/services/window.service';

@Component({
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportCertificateMatrix()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-certificates-matrix' | translate }}</span>
        </button>
      </mat-menu>
    </div>
  `,
  styles: [
    `
      :host {
        display: flex;
        align-items: center;
        ::ng-deep {
          path {
            stroke: var(--white) !important;
          }
        }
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
export class CertificateMatrixHeaderCell implements IHeaderGroupAngularComp {
  public componentParent;
  public accessTranslation = availableRoutes.certificatesManagement + '.' + availableRoutes.certificatesMatrix;
  public params;
  public cell?: ICellRendererParams;
  constructor(
    private translate: TranslateService,
    private certificateManagementService: CertificateManagementService
  ) {}

  agInit(params: IHeaderGroupParams<any>): void {
    this.params = params;
    this.componentParent = this.params.context.componentParent;
  }
  // agInit(params: IHeaderParams<any>): void {
  //   this.params = params;
  //   this.componentParent = this.params.context.componentParent;
  // }

  refresh(params: IHeaderParams) {
    return false;
  }

  exportCertificateMatrix() {
    this.certificateManagementService.exportToBeExpiredList().subscribe(res => {
      const fileName = this.translate.instant(this.accessTranslation + '.title');
      WindowService.exportExcelFile(res, fileName);
    });
  }
}
