import { Component } from '@angular/core';
import { GridReadyEvent } from 'ag-grid-community';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { OvertimeGridComponent } from './ag-grid/overtime-list.grid';

@Component({
  selector: 'm11-overtime-list',
  templateUrl: './overtime-list.component.html',
  styleUrls: ['./overtime-list.component.scss'],
})
/*
 * the table details which contains the main details of the table and the columns definitions
 */
export class OvertimeListComponent extends OvertimeGridComponent implements GridList {
  date;
  currentYear;
  gridReady(event: GridReadyEvent) {
    this.initAgGrid();
  }
  /**
   * this method is responsible for initializing the grid by getting the data from backend API
   */
  initAgGrid() {
    const _self = this;
    this.overtimeListService
      .getOvertimeList(
        this.paginationConfig?.year,
        this.paginationConfig?.month,
        this.paginationConfig?.current_page,
        this.paginationConfig?.filter
      )
      .subscribe({
        next: res => {
          this.date = { from: res.monthStart, to: res.monthEndDate };
          this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
          if (!this.currentYear) {
            this.currentYear = {
              year: +res.monthEndDate.split('-')[0],
              month: +res.monthEndDate.split('-')[1],
            };
          }
          this.gridOptions.api.setRowData(res.overtime);
        },
        error: err => {
          if (err.status === 422) {
            _self.gridOptions.api.setRowData([]);
          }
        },
      });
  }
  updateDate(e) {
    this.catchDateParams(e);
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
