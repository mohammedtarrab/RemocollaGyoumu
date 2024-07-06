import { Component, OnInit } from '@angular/core';
import { ClosedProjectsListGrid } from './ag-grid/closed-projects-list.grid';
/**
 * Component contains `Closed Company Projects List` and its filter
 */
@Component({
  selector: 'closed-projects-list',
  templateUrl: `./closed-projects-list.component.html`,
  styleUrls: ['./closed-projects-list.component.scss'],
})
export class ClosedProjectsListComponent extends ClosedProjectsListGrid implements OnInit {
  /** Get all Closed Company Projects List */
  initAgGrid() {
    this.m23ListsService
      .getClosedProjectsList(this.paginationConfig?.filter, this.paginationConfig?.current_page)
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
