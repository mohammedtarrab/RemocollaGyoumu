import { Component, Input, OnInit } from '@angular/core';
import { GridReadyEvent } from 'ag-grid-community';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { TransactionsRecordGridComponent } from './ag-grid/view-material-folder.grid';
/** Showing transactions record as an Ag-Grid table  */
@Component({
  selector: 'app-transactions-record',
  templateUrl: './transactions-record.component.html',
  styleUrls: ['./transactions-record.component.scss'],
})
export class TransactionsRecordComponent extends TransactionsRecordGridComponent implements OnInit, GridList {
  @Input('rowData') rowData;
  updateDate?: Function;
  updateFilter: Function;
  meta = { last_page: 1 };

  gridReady(event: GridReadyEvent) {
    this.initAgGrid();
  }

  initAgGrid() {
    this.paginationConfig = { ...this.paginationConfig, last_page: this.meta.last_page };
    super.setRowData(this.rowData);
  }

  updatePage(e) {
    this.catchPagination(e);
    this.initAgGrid();
  }
}
