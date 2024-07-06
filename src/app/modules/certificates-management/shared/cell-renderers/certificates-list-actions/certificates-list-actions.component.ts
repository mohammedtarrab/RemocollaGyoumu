import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AssignCertificateDialog } from 'src/app/modules/certificates-management/shared/dialogs/assign-certificate/assign-certificate.dialog';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { CertificateManagementService } from '../../../services/certificate-management.service';

@Component({
  selector: 'app-certificates-list-actions',
  template: `
    <button (click)="openAssignDialog()" class="assign-btn btn">
      <mat-icon svgIcon="link_tilted_icon"></mat-icon>
    </button>
    <button (click)="openDeleteDialog()" class="delete-btn btn">
      <mat-icon svgIcon="delete_bin"></mat-icon>
    </button>
    <!-- <button mat-menu-item (click)="printEmployeesList()">
          <mat-icon svgIcon="print"></mat-icon>
          <span>{{ accessTranslation + '.print' | translate }}</span>
        </button> -->
  `,
  styles: [
    `
      :host {
        display: flex;
        column-gap: 0.5rem;
      }
      .btn {
        all: initial;
        width: fit-content;
        height: fit-content;
        padding: 0.3rem 0.3rem;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 5px;
        cursor: pointer;
      }
      .assign-btn {
        background-color: #e8f2f0;
        border: solid #157160 1px;
      }
      .delete-btn {
        background-color: #fef2f0;
        border: solid #ff6b6b 1px;
      }
      /* .more-btn {
        background-color: white;
        display: flex;
        justify-content: center;
        align-items: center;
        scale: 0.8;
        transition: all 0.3s ease-in-out;
        mat-icon {
          rotate: 90deg;
        }
        &:hover {
          background-color: #d7f2ed;
        }
      } */
    `,
  ],
})
export class CertificatesListActionsComponent {
  cell: ICellRendererParams;
  accessTranslation = availableRoutes.certificatesManagement + '.' + availableRoutes.certificatesList;
  constructor(
    private dialogService: DialogService,
    private certificateManagementService: CertificateManagementService
  ) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    return false;
  }
  openAssignDialog() {
    this.dialogService
      .openDialog(AssignCertificateDialog, {
        width: '750px',
        height: '550px',
        data: {
          accessTranslation: this.accessTranslation,
          id: this.cell.data.id,
        },
      })
      .subscribe(data => {
        if (data) {
        }
      });
  }
  openDeleteDialog() {
    this.dialogService
      .openDialog(DeleteDialogComponent, {
        width: '30vw',
        height: '30vh',
        data: {
          title: 'certificate',
          nameToDelete: this.cell.data.title,
          msg: 'delete-msg',
        },
      })
      .subscribe(data => {
        if (data) {
          this.certificateManagementService.deleteCertificate(this.cell.data.id).subscribe(res => {
            this.cell.api.applyTransaction({ remove: this.cell.api.getSelectedRows() });
          });
        }
      });
  }
}
