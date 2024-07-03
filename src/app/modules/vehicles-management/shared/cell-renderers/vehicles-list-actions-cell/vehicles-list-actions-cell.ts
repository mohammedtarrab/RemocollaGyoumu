import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AddVehicleDialog } from '../../dialogs/add-vehicle/add-vehicle.dialog';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
/**
 * Component for rendering actions in the vehicles list cells in ag-Grid.
 */
@Component({
  selector: '',
  template: `
    <button mat-stroked-button color="red" (click)="deleteVehicle()">
      <mat-icon svgIcon="delete_bin"></mat-icon>
    </button>
    <button mat-stroked-button (click)="editVehicle()" color="yellow">
      <mat-icon svgIcon="edit_list"></mat-icon>
    </button>
  `,
  styles: [``],
})
export class VehiclesListActionsCell {
  cell: ICellRendererParams;
  accessTranslation = availableRoutes.vehiclesManagement + '.' + availableRoutes.vehiclesList;

  constructor(private dialog: DialogService) {}

  /**
   * Opens the dialog for editing a vehicle.
   */
  editVehicle() {
    this.dialog.openDialog(AddVehicleDialog, {
      width: '600px',
      height: '350px',
      data: { accessTranslation: this.accessTranslation, editMode: true, ...this.cell.data },
    });
  }

  /**
   * Opens the dialog for deleting a vehicle.
   */
  deleteVehicle() {
    this.dialog.openDialog(DeleteDialogComponent, {
      width: '25%',
      height: '30%',
      data: {
        title: 'event',
        msg: 'delete-msg',
      },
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
