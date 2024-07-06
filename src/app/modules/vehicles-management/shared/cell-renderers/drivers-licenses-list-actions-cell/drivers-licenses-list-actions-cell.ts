import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { UnassignLicenseDialog } from '../../dialogs/unassign-license/unassign-license.dialog';
import { AssignLicenseDialog } from '../../dialogs/assign-license/assign-license.dialog';
/**
 * Component for rendering actions in the drivers licenses list grid.
 */
@Component({
  selector: '',
  template: `
    <button mat-stroked-button color="red" (click)="unassignLicense()">
      <mat-icon svgIcon="unassign_red_icon"></mat-icon>
    </button>
    <button mat-stroked-button (click)="editLicense()" color="yellow">
      <mat-icon svgIcon="edit_list"></mat-icon>
    </button>
  `,
  styles: [``],
})
export class DriversLicensesListActionsCell {
  cell: ICellRendererParams;
  accessTranslation = availableRoutes.vehiclesManagement + '.' + availableRoutes.driversLicensesList;

  constructor(private dialog: DialogService) {}
  
  /**
   * Opens the dialog for editing a license.
   */
  editLicense() {
    this.dialog.openDialog(AssignLicenseDialog, {
      width: '600px',
      height: '350px',
      data: { accessTranslation: this.accessTranslation, editMode: true, ...this.cell.data },
    });
  }

  /**
   * Opens the dialog for unassigning a license.
   */
  unassignLicense() {
    this.dialog.openDialog(UnassignLicenseDialog, {
      width: '400px',
      height: '250px',
      data: { accessTranslation: this.accessTranslation },
    });
  }

  /**
   * Initializes the cell with the renderer parameters.
   * @param params - The cell renderer parameters.
   */
  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  /**
   * Refreshes the cell.
   * @param params - The cell renderer parameters.
   * @returns Whether the refresh was successful.
   */
  refresh(params: ICellRendererParams): boolean {
    return false;
  }
}
