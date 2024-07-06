import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { CustomersListGridComponent } from './ag-grid/customers-list.grid';
import { CustomersManagementService } from '../../services/customers-management.service';
import { AddressPipe } from 'src/app/shared/pipes/address.pipe';

@Component({
  selector: 'customers-list',
  templateUrl: './customers-list.component.html',
  styleUrls: ['./customers-list.component.scss'],
  providers: [DatePipe, AddressPipe],
})
/**
 * this component is responsible for showing customers list data
 */
export class CustomersListComponent extends CustomersListGridComponent implements OnInit, GridList {
  constructor(
    public translate: TranslateService,
    private customerService: CustomersManagementService,
    // group of address
    addressPipes: AddressPipe,
    routr: Router,
    routes: ActivatedRoute
  ) {
    super(translate, addressPipes, routr, routes);
  }

  onReady(e) {
    this.getCustomers();
  }
  /**
   * this method is responsible for getting customers list data
   */
  getCustomers() {
    this.customerService
      .getCustomersManagementList(this.paginationConfig?.current_page, this.paginationConfig?.filter)
      .subscribe(res => {
        this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
        this.gridOptions.api.setRowData(res.data.customers);
      });
  }

  updatePage(e) {
    this.catchPagination(e);
    this.getCustomers();
  }

  updateFilter(event) {
    this.catchFilterData(event?.formValue);
    this.getCustomers();
  }
}
