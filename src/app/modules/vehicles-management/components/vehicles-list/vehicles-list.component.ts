import { Component } from '@angular/core';
import { VehiclesListGrid } from './ag-grid/vehicles-list.grid';
/**
 * the table details which contains the main details of the table and the columns definitions
 */
@Component({
  selector: 'app-vehicles-list',
  templateUrl: './vehicles-list.component.html',
  styleUrls: ['./vehicles-list.component.scss'],
})
export class VehiclesListComponent extends VehiclesListGrid {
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

  /**
   * this method is responsible for getting the table data from backend API
   */
  initGrid() {
    // this.vehiclesManagementService.getCertificateManagementList(this.paginationConfig?.current_page, this.paginationConfig?.filter).subscribe(res => )
  }
  /**
   * this method is responsible for redirecting the user to "add vehicle" widget
   */
  addVehicle() {
    //  the state property is used to store editMode property in the local session because the user may have clicked either the edit button or the row to show the details
    this.router.navigate(['vehicle-details', 11], { state: { editMode: true }, relativeTo: this.route });
  }
}
