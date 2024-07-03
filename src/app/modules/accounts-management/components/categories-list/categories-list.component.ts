import { Component, OnInit } from '@angular/core';
import { GridReadyEvent } from 'ag-grid-community';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { AddCategoryDialogComponent } from '../../shared/add-category-dialog/add-category-dialog.component';
import { CategoriesGridComponent } from './ag-grid/categories-list.grid';
/**
 * Angular component for managing categories list.
 * This component extends the CategoriesGridComponent and provides functionality
 * for initializing and interacting with the ag-Grid for displaying categories.
 */
@Component({
  selector: 'app-categories-list',
  templateUrl: './categories-list.component.html',
  styleUrls: ['./categories-list.component.scss'],
})
export class CategoriesListComponent extends CategoriesGridComponent implements OnInit, GridList {
  gridReady(event: GridReadyEvent) {
    this.initAgGrid();
  }

  /**
   * Initializes the ag-Grid with categories data.
   */
  initAgGrid() {
    this.accountsService.getCategoriesList(1).subscribe({
      next: res => {
        this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
        super.setRowData(res.data);
      },
      error: err => {
        if (err.status === 422) {
          super.setRowData([]);
        }
      },
    });
  }

  updateDate(e) {}

  /**
   * Updates the page of the ag-Grid based on pagination.
   * @param {any} e - The pagination event.
   */
  updatePage(e) {
    this.catchPagination(e);
    this.initAgGrid();
  }

  /**
   * Updates the filter of the ag-Grid based on filter data.
   * @param {any} e - The filter event.
   */
  updateFilter(e) {
    this.catchFilterData(e?.formValue);
    this.initAgGrid();
  }

  /**
   * Adds a new category using a dialog.
   */
  addNewCategory() {
    this.dialog
      .openDialog(AddCategoryDialogComponent, {
        height: '50vh',
        width: '25vw',
      })
      .subscribe(data => {
        if (data) {
          this.accountsService.addNewCategory(data).subscribe(res => {
            this.gridOptions.api.applyTransaction({ add: [res.data], addIndex: 0 });
          });
        }
      });
  }
}
