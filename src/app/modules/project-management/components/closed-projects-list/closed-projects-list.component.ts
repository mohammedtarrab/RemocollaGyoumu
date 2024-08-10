import { Component, OnInit } from '@angular/core';
import { ClosedProjectsListGrid } from './ag-grid/closed-projects-list.grid';
@Component({
  selector: 'closed-projects-list',
  templateUrl: `./closed-projects-list.component.html`,
  styleUrls: ['./closed-projects-list.component.scss'],
})
export class ClosedProjectsListComponent extends ClosedProjectsListGrid implements OnInit {
  initAgGrid() {
    this.m23ListsService
      .getClosedProjectsList(this.paginationConfig?.filter, this.paginationConfig?.current_page)
      .subscribe(res => {
        this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
        this.gridOptions.api.setRowData(res.data);
        this.charterService.canChangeProjectStatus = res.canChangeProjectStatus;
        this.charterService.canDeleteProject = res.canDeleteProject;
      });
  }

  gridReady(e) {
    this.initAgGrid();
  }

  updatePage(e) {
    this.catchPagination(e);
    this.initAgGrid();
  }

  updateFilter(e) {
    this.catchFilterData(e?.formValue);
    this.initAgGrid();
  }
}
