import { Component, inject } from '@angular/core';
import { ToBeExpiredListGrid } from './ag-grid/to-be-expired-list.grid';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { RenewCertificateDialog } from '../../shared/dialogs/renew-certificate/renew-certificate.dialog';

@Component({
  selector: 'app-to-be-expired-list',
  templateUrl: './to-be-expired-list.component.html',
  styleUrls: ['./to-be-expired-list.component.scss'],
})
/*
 * the table details which contains the main details of the table and the columns definitions
 */
export class ToBeExpiredListComponent extends ToBeExpiredListGrid {
  dialogService = inject(DialogService);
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
   * this method is responsible for initializing the grid by getting the backend data and assign it to the table
   */
  initGrid() {
    this.certificateManagementService
      .getToBeExpiredList(this.paginationConfig?.current_page, this.paginationConfig?.filter)
      .subscribe(({ meta, toBeExpiredCertificate, categories }) => {
        this.paginationConfig = { ...this.paginationConfig, ...meta };
        this.gridOptions.api.setRowData(toBeExpiredCertificate);
        this.categories = categories.map(el => {
          return { value: el.id, key: el.title };
        });
        this.initListOfInputs(this.categories);
      });
  }
}
