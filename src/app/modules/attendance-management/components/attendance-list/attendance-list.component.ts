import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { AttendanceManagementService } from '../../services/attendance-management.service';
import { AttendanceGridComponent } from './ag-grid-list/attendance-list.grid';
/**
 * Component representing the attendance list.
 */
@Component({
  selector: 'm38-attendance-list',
  templateUrl: './attendance-list.component.html',
  styleUrls: ['./attendance-list.component.scss'],
})
export class AttendanceListComponent extends AttendanceGridComponent implements GridList {
  /**
   * The initial date for the attendance list.
   * @type {any}
   */
  initialDate;

  constructor(
    public translate: TranslateService,
    private routeChild: ActivatedRoute,
    private routerChild: Router,
    private attendanceManagementService: AttendanceManagementService
  ) {
    super(translate, routeChild, routerChild);
  }

  /**
   * Event handler for when the grid table is ready.
   * @param {any} e - The event data.
   * @returns {void}
   */
  OnReady(e) {
    this.getAttendanceList();
  }

  /**
   * Retrieves the attendance list.
   * @returns {void}
   */
  getAttendanceList() {
    this.attendanceManagementService
      .getAttendanceList(
        this.paginationConfig?.year,
        this.paginationConfig?.month,
        this.paginationConfig?.day,
        this.paginationConfig?.current_page,
        this.paginationConfig?.filter
      )
      .subscribe({
        next: res => {
          this.setRowData(res.data);
          if (!this.initialDate) {
            const date = res.date.split('-');
            this.initialDate = { year: +date[0], month: +date[1], day: +date[2] };
          }
          this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
        },
        error: () => {
          this.setRowData([]);
        },
      });
  }

  /**
   * Updates the date for the attendance list.
   * @param {any} e - The event data.
   * @returns {void}
   */
  updateDate(e) {
    this.catchDateParams(e);
    this.getAttendanceList();
  }
  
  /**
   * Updates the page for the attendance list.
   * @param {any} e - The event data.
   * @returns {void}
   */

  updatePage(e) {
    this.catchPagination(e);
    this.getAttendanceList();
  }

  /**
   * Updates the filter for the attendance list.
   * @param {any} event - The event data.
   * @returns {void}
   */
  updateFilter(event) {
    this.catchFilterData(event?.formValue);
    this.getAttendanceList();
  }
}
