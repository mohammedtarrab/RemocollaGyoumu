import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { SalesListGridComponent } from './ag-grid/sales-list.grid';
import { SalesManagementService } from '../../services/sales-management.service';
/**
 * this component is responsible for showing sales list table and its details
 */
@Component({
  selector: 'customers-list',
  templateUrl: './sales-list.component.html',
  styleUrls: ['./sales-list.component.scss'],
  providers: [DatePipe],
})
export class SalesListComponent extends SalesListGridComponent implements OnInit, GridList {
  constructor(
    public translate: TranslateService,
    public override salesManagementService: SalesManagementService,
    router: Router,
    routes: ActivatedRoute
  ) {
    super(translate, router, routes, salesManagementService);
  }

  gridReady(e) {
    this.getSales();
  }
  /**
   * this method is responsible for redirecting the user to the "add sale" widget
   */
  addSale() {
    this.router.navigate(['sale', 'add'], { relativeTo: this.route });
  }
  /**
   * this method is responsible for getting the table data
   */
  getSales() {
    this.salesManagementService
      .getSalesManagementList(this.paginationConfig?.current_page, this.paginationConfig?.filter)
      .subscribe(res => {
        this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
        this.gridOptions.api.setRowData(res.sales);
      });
  }

  updatePage(e) {
    this.catchPagination(e);
    this.getSales();
  }

  updateFilter(event) {
    this.catchFilterData(event?.formValue);
    this.getSales();
  }
}
