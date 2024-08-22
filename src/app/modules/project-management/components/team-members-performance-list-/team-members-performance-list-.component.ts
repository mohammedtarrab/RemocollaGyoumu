import { Component, OnInit } from '@angular/core';
import { TeamMembersPerformanceListGrid } from './ag-grid/team-members-performance-list-.grid';
@Component({
  selector: 'team-members-performance-list-',
  templateUrl: `./team-members-performance-list-.component.html`,
  styleUrls: ['./team-members-performance-list-.component.scss'],
})
export class TeamMembersPerformanceListComponent extends TeamMembersPerformanceListGrid implements OnInit {
  dataRange: { start: string; end: string };
  initAgGrid() {
    this.m23ListsService
      .getTeamMembersPerformanceList(this.paginationConfig?.filter, this.paginationConfig?.current_page)
      .subscribe(res => {
        this.dataRange = { start: res.startDate, end: res.endDate };
        this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
        this.gridOptions.api.setRowData(res.data);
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
