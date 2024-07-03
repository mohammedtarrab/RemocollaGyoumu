import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { CertificateManagementService } from '../../../services/certificate-management.service';
import { RenewCertificateDialog } from '../../dialogs/renew-certificate/renew-certificate.dialog';
import * as moment from 'moment';

@Component({
  selector: 'app-certificates-list-actions',
  template: `
    <button (click)="renewCertificate()">
      <mat-icon svgIcon="renew_icon"></mat-icon>
    </button>
  `,
  styles: [
    `
      :host {
        display: flex;
        padding: 0 10px 0 0;
      }
      button {
        margin-left: auto;
        padding: 8px;
        width: fit-content;
        height: fit-content;
        display: flex;
        justify-content: center;
        align-items: center;
        border: 1px solid #1b7b68;
        background: #1b7b681a 0% 0% no-repeat padding-box;
        scale: 0.8;
        border-radius: var(--borderRadius);
        cursor: pointer;
        mat-icon {
          scale: 1;
        }
      }
    `,
  ],
})
export class ToBeExpiredListActionsComponent {
  cell: ICellRendererParams;
  accessTranslation = availableRoutes.certificatesManagement + '.' + availableRoutes.toBeExpiredList;
  parent: any;
  constructor(
    private dialogService: DialogService,
    private certificateManagementService: CertificateManagementService
  ) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
    this.parent = this.cell.context.parent;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
  renewCertificate() {
    this.dialogService
      .openDialog(RenewCertificateDialog, {
        width: '500px',
        height: '400px',
        data: {
          accessTranslation: this.accessTranslation,
          id: this.cell.data.certificate.id,
          employeeId: this.cell.data?.employee?.id,
          minDate: this.cell.data?.minDate,
          paginationConfig: this.parent.paginationConfig,
        },
      })
      .subscribe(data => {
        if (data) {
          this.cell.api.setRowData(data.toBeExpiredCertificate);
          this.cell.api.refreshCells({ force: true });
          // this.cell.api.applyTransaction({ remove: this.cell.api.getSelectedRows() });
        }
      });
  }
}
