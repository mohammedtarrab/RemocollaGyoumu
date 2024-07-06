import { Component, OnInit } from '@angular/core';
import { ClosedCustomerProjectsListGrid } from './ag-grid/closed-customer-projects-list.grid';
/**
 * Component contains `Closed Customer Projects List` and its filter
 */
@Component({
  selector: 'closed-projects-list',
  templateUrl: `./closed-customer-projects-list.component.html`,
  styleUrls: ['./closed-customer-projects-list.component.scss'],
})
export class ClosedCustomerProjectsListComponent extends ClosedCustomerProjectsListGrid implements OnInit {
  /** Get all Closed Customer Projects List */
  initAgGrid() {
    this.m23ListsService
      .getCustomerClosedProjectsList(this.paginationConfig?.filter, this.paginationConfig?.current_page)
      .subscribe(res => {
        this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
        this.gridOptions.api.setRowData(res.data);
      });
  }

  /** When table ready to initialized */
  gridReady(e) {
    this.initAgGrid();
  }

  /** Handle the pagination */
  updatePage(e) {
    this.catchPagination(e);
    this.initAgGrid();
  }

  /** Handle the filter values */
  updateFilter(e) {
    this.catchFilterData(e?.formValue);
    this.initAgGrid();
  }
}
