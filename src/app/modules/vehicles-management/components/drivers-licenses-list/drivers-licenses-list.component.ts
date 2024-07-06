import { Component } from '@angular/core';
import { DriversLicensesListGrid } from './ag-grid/drivers-licenses-list.grid';
import { AssignLicenseDialog } from '../../shared/dialogs/assign-license/assign-license.dialog';
/**
 * the table details which contains the main details of the table and the columns definitions
 */
@Component({
  selector: 'app-drivers-licenses-list',
  templateUrl: './drivers-licenses-list.component.html',
  styleUrls: ['./drivers-licenses-list.component.scss'],
})

export class DriversLicensesListComponent extends DriversLicensesListGrid {
  updateFilter(e) {
    this.catchFilterData(e.formValue);
    this.initGrid();
  }
  gridReady(e) {
    this.initGrid();
  }
  updatePage(e) {
    this.catchPagination(e);
    this.initGrid();
  }
  initGrid() {}

  /**
   * this method is responsible for opening the assign license dialog to assign a new license
   */
  assignLicense() {
    this.dialogService.openDialog(AssignLicenseDialog, {
      width: '600px',
      height: '400px',
      data: { accessTranslation: this.accessTranslation },
    });
  }
}
