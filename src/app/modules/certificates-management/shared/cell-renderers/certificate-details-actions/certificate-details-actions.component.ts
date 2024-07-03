import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { CertificateManagementService } from '../../../services/certificate-management.service';
import { UnassignEmployeeDialog } from '../../dialogs/unassign-employee/unassign-employee.dialog';
import { EditEmployeeCertificateDialog } from '../../dialogs/edit-employee-certificate/edit-employee-certificate.dialog';

@Component({
  selector: 'app-certificates-list-actions',
  template: `
    <button mat-stroked-button (click)="editEmployeeCertificate()" color="yellow">
      <mat-icon svgIcon="edit_list"></mat-icon>
    </button>
    <button mat-stroked-button color="red" (click)="unassignEmployee()">
      <mat-icon svgIcon="unassign_red_icon"></mat-icon>
    </button>
  `,
  styles: [``],
})
export class CertificateDetailsActionsComponent {
  cell: ICellRendererParams;
  accessTranslation = availableRoutes.certificatesManagement + '.' + availableRoutes.certificatesList;
  constructor(
    private dialog: DialogService,
    private certificateManagementService: CertificateManagementService
  ) {}

  editEmployeeCertificate() {
    this.dialog
      .openDialog(EditEmployeeCertificateDialog, {
        width: '500px',
        height: '400px',
        data: {
          accessTranslation: this.accessTranslation,
          ...this.cell.data,
          id: this.cell['id'],
          employeeId: this.cell.data.id,
        },
      })
      .subscribe(res => {
        if (res)
          this.cell.api.applyTransaction({
            update: [res.certificate],
          });
        this.cell.api.refreshCells({ force: true });
      });
  }
  unassignEmployee() {
    this.dialog
      .openDialog(UnassignEmployeeDialog, {
        width: '500px',
        height: '300px',
        data: {
          accessTranslation: this.accessTranslation,
          name: this.cell.data.employeeName,
        },
      })
      .subscribe(data => {
        if (data)
          this.certificateManagementService.unassignEmployee(this.cell['id'], this.cell.data.id).subscribe(res => {
            this.cell.api.applyTransaction({ remove: this.cell.api.getSelectedRows() });
          });
      });
  }
  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    return false;
  }
}
