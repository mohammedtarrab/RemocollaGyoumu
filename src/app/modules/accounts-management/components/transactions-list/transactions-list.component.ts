import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { GridReadyEvent } from 'ag-grid-community';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { Transaction, metaPaginate } from '../../interfaces/transaction.interface';
import { TransactionsGridComponent } from './ag-grid/transactions-list.grid';
/**
 * Angular component for displaying a list of transactions.
 * This component extends the TransactionsGridComponent and provides functionality to display
 * and interact with a list of main transactions using Ag-Grid.
 */
@Component({
  selector: 'app-transactions-list',
  templateUrl: './transactions-list.component.html',
  styleUrls: ['./transactions-list.component.scss'],
})
export class TransactionsListComponent extends TransactionsGridComponent implements OnInit, GridList, OnChanges {
  /**
   * The function to update filters.
   * @type {Function}
   */
  updateFilter: Function;
  /**
   * Input property for main transactions data.
   * @type {Transaction[]}
   */
  @Input() mainTransactions: Transaction[];

  /**
   * Input property for pagination metadata.
   * @type {metaPaginate}
   */
  @Input() meta: metaPaginate;

  /**
   * Output property emitting the page change event.
   * @type {EventEmitter<number>}
   */
  @Output() page = new EventEmitter<number>();

  override ngOnInit(): void {
    super.ngOnInit();
    this.accountsService.mainMeta.subscribe(meta => {
      if (meta) {
        this.paginationConfig = { ...this.paginationConfig, ...meta };
      }
    });
  }

  gridReady(event: GridReadyEvent) {
    this.initAgGrid();
  }

  /**
   * Handles changes to input property [mainTransactions].
   * @param {SimpleChanges} changes - The changes to input properties.
   */
  ngOnChanges(changes: SimpleChanges) {
    if (changes['mainTransactions']) {
      this.initAgGrid();
    }
  }

  /**
   * Initializes the Ag-Grid with main transactions data.
   */
  initAgGrid() {
    this.paginationConfig = { ...this.paginationConfig, last_page: this.meta.last_page };
    super.setRowData(this.mainTransactions);
  }

  /**
   * Handles the page change event.
   * @param {number} e - The page number.
   */
  updatePage(e) {
    this.page.emit(e);
    this.accountsService.transactionsListCurrentPage = e;
    this.catchPagination(e);
  }
}
