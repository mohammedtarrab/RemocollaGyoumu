import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { SalaryReport } from '../../interfaces/salary-report.interface';
import { SalaryManagementService } from '../../services/salary-management.service';
import { SalaryGridComponent } from './ag-grid/salary-list.grid';
/**
 * Component responsible for managing and viewing the `Salary List`.
 */
@Component({
  selector: 'm8-salary-list',
  templateUrl: './salary-list.component.html',
  styleUrls: ['./salary-list.component.scss'],
})
export class SalaryListComponent extends SalaryGridComponent implements GridList {
  currentDate;
  initialDate;
  salaryReport: SalaryReport[];
  constructor(
    public translate: TranslateService,
    private salaryService: SalaryManagementService,
    routeChild: ActivatedRoute,
    routerChild: Router
  ) {
    super(translate, routeChild, routerChild);
  }

  OnReady(e) {
    this.getSalaryReports();
  }

  /**
   * Retrieves the salary reports based on the current pagination and filter configurations.
   */
  getSalaryReports() {
    this.salaryService
      .getSalaryReports(
        this.paginationConfig?.year,
        this.paginationConfig?.month,
        this.paginationConfig?.current_page,
        this.paginationConfig.filter
      )
      .subscribe({
        next: res => {
          this.salaryReport = res.salaryReport;
          this.setRowData(this.salaryReport);
          this.currentDate = { from: res.monthStart, to: res.monthEndDate };
          if (!this.initialDate) {
            const date = new Date(res.monthEndDate);
            this.initialDate = { year: date.getFullYear(), month: date.getMonth() + 1 };
          }
        },
        error: () => {
          this.setRowData([]);
        },
      });
  }

  /**
   * Updates the date parameters and retrieves the corresponding salary reports.
   * @param {*} e The event object containing date parameters.
   */
  updateDate(e) {
    this.catchDateParams(e);
    this.getSalaryReports();
  }

  /**
   * Updates the pagination parameters and retrieves the corresponding salary reports.
   * @param {*} e The event object containing pagination parameters.
   */
  updatePage(e) {
    this.catchPagination(e);
    this.getSalaryReports();
  }

  /**
   * Updates the filter parameters and retrieves the corresponding salary reports.
   * @param {*} event The event object containing filter form value.
   */
  updateFilter(event) {
    this.catchFilterData(event?.formValue);
    this.getSalaryReports();
  }
}
