import { Component } from '@angular/core';
import { SalesPaymentsGridComponent } from './ag-grid/sales-payments.grid';
import { GridReadyEvent } from 'ag-grid-community';
import { MonthlyPaymentsChartDialog } from '../../shared/dialogs/monthly-payments-chart/monthly-payments-chart.dialog';
import { CustomDate } from 'src/app/shared/components/datepicker/datepicker.interface';
/**
 * this component is responsible for showing payment list table and its details
 */
@Component({
  selector: 'app-sales-payments',
  templateUrl: './sales-payments.component.html',
  styleUrls: ['./sales-payments.component.scss'],
})
export class SalesPaymentsComponent extends SalesPaymentsGridComponent {
  // the following properties are responsible for date filter above the table
  initialDate: CustomDate;
  startDate;
  endDate;

  updateFilter(filter) {
    this.catchFilterData(filter.formValue);
    this.initGrid();
  }
  updatePage(page) {
    this.catchPagination(page);
    this.initGrid();
  }

  onReady(event: GridReadyEvent) {}

  /**
   * this method is responsible for getting the table data
   */
  initGrid() {
    this.salesManagementService
      .getPaymentsList(this.paginationConfig?.current_page, this.paginationConfig)
      .subscribe(res => {
        this.paginationConfig = {
          ...this.paginationConfig,
          last_page: res.meta.last_page,
          filter: { ...this.paginationConfig.filter, year: res.endDate.split('-')[0] },
        };
        this.gridOptions.api.setRowData(res.salesPayment);
        this.initialDate = { year: +res.endDate.split('-')[0] };
        this.startDate = res.startDate;
        this.endDate = res.endDate;
      });
  }

  updateDate(date) {
    this.catchDateParams(date);
    this.initGrid();
  }

  // this method is responsible for opening monthly payments chart dialog
  showPaymentsChart() {
    this.dialogService.openDialog(MonthlyPaymentsChartDialog, {
      width: '1000px',
      height: '600px',
      data: {
        accessTranslation: this.accessTranslation,
        date: { startDate: this.startDate, endDate: this.endDate },
      },
    });
  }
}
