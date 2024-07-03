import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { CertificateManagementService } from '../../../services/certificate-management.service';
import { certificateMatrixStatuses } from '../../../constants/certificates-matrix';

@Component({
  selector: 'app-certificates-list-actions',
  template: `
    <div *ngFor="let status of certificateMatrixStatuses" [style.--color]="status.color" class="status">
      <span></span>
      {{ accessTranslation + '.' + status.name | translate }}
    </div>
  `,
  styles: [
    `
      :host {
        display: flex;
        column-gap: 1rem;
      }
      .status {
        font-size: 0.9rem;
        display: flex;
        align-items: center;
        column-gap: 0.5rem;
        span {
          display: block;
          width: 16px;
          height: 16px;
          background-color: var(--color);
          border-radius: 50%;
        }
      }
    `,
  ],
})
export class CertificateHeaderCellComponent {
  cell: ICellRendererParams;
  accessTranslation = availableRoutes.certificatesManagement + '.' + availableRoutes.certificatesMatrix;
  certificateMatrixStatuses = certificateMatrixStatuses;
  constructor() {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(): boolean {
    return false;
  }
}
