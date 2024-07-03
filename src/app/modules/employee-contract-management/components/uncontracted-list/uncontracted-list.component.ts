import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { UnContractedGridComponent } from './ag-grid/uncontracted-list.grid';
import { UnContractedListService } from '../../services/uncontracted-list.service';
/**
 * Component for displaying the Uncontracted list in the employee contract management module.
 * Extends the UnContractedGridComponent class and implements the GridList interface.
 */
@Component({
  selector: 'm3-uncontracted-list',
  templateUrl: './uncontracted-list.component.html',
  styleUrls: ['./uncontracted-list.component.scss'],
})
export class UncontractedListComponent extends UnContractedGridComponent implements GridList {
  currentDate;
  initialDate;
  years;
  employees: any[];

  constructor(
    public translate: TranslateService,
    private uncontractedService: UnContractedListService,
    routeChild: ActivatedRoute,
    routerChild: Router
  ) {
    super(translate, routeChild, routerChild);
  }

  /**
   * Retrieves the uncontracted list from the server based on pagination and filter parameters.
   */
  getList() {
    this.uncontractedService
      .getUnContractedList(
        this.paginationConfig?.year,
        this.paginationConfig?.current_page,
        this.paginationConfig.filter
      )
      .subscribe({
        next: res => {
          this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
          this.employees = res.employees;
          this.years = res.years;
          this.isOld = res.is_old;
          this.setRowData(this.employees);
          this.currentDate = res.date;
          if (!this.initialDate) {
            const date = res.date.to.split('-')[0];
            this.paginationConfig.year = date;
            this.initialDate = { year: +date };
          }
        },
        error: () => {
          this.setRowData([]);
        },
      });
  }

  /**
   * Updates the date parameter and triggers the list update.
   * @param {*} e - The date parameter.
   */
  updateDate(e) {
    this.catchDateParams(e);
    this.getList();
  }

  /**
   * Updates the pagination parameter and triggers the list update.
   * @param {*} e - The pagination parameter.
   */
  updatePage(e) {
    this.catchPagination(e);
    this.getList();
  }

  /**
   * Updates the filter parameter and triggers the list update.
   * @param {*} event - The filter parameter.
   */
  updateFilter(event) {
    this.catchFilterData(event?.formValue);
    this.getList();
  }
}
