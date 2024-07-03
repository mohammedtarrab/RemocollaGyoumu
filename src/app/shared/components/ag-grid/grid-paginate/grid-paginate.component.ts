import { Input, Component, OnChanges, SimpleChanges, Output, EventEmitter, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { GridOptions } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { NumberValidator } from 'src/app/shared/validators/must-number';
/** Ag-Grid Pagination component for viewing the pagination of the tables and navigating between pages. */
@Component({
  selector: 'app-grid-paginate',
  templateUrl: './grid-paginate.component.html',
  styleUrls: ['./grid-paginate.component.scss'],
})
export class GridPaginateComponent implements OnChanges, OnInit {
  // Input for pagination configuration
  @Input('paginationConfig') paginationConfig;

  // Input for Ag-Grid options
  @Input('gridOptions') gridOptions: GridOptions;

  // Input for the action
  @Input('action') action: string;

  // Output event emitter for new data
  @Output('newData') newData = new EventEmitter();

  // Variable to control the end index of displayed pages
  cutEnd = 3;

  // Variable to control the start index of displayed pages
  cutStart = 0;

  // Array to store the page numbers
  pages: number[];

  // Form control for page selection
  pageControl: FormControl<number>;

  // Translation data for public routes
  publicTranslation = availableRoutes.usersManagement;

  // Current page number
  currentPage = 1;

  // For filling rows
  rowData: any[] = [];

  // Storing the timer data
  timeout: any;

  /**
   * Gets an array of page numbers based on the last page in the pagination configuration.
   * @returns {number[]} - Array of page numbers.
   */
  get arr(): number[] {
    const arr = [];
    for (let i = 1; i <= this.paginationConfig?.last_page; i++) arr.push(i);
    this.pages = arr.slice(this.cutStart, this.cutEnd);
    return this.pages;
  }

  constructor() {}

  ngOnInit(): void {
    this.pageControl = new FormControl(this.paginationConfig?.current_page, [
      Validators.required,
      NumberValidator.numberValidator,
      Validators.min(1),
    ]);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['paginationConfig'].currentValue) {
      this.paginationConfig.current_page;
      this.currentPage = this.paginationConfig.current_page;
      this.determineRange(this.paginationConfig.current_page);
    }
    if (changes['paginationConfig'] && changes['paginationConfig'].previousValue) {
      if (changes['paginationConfig'].currentValue.reset) {
        this.paginationConfig.current_page = 1;
        this.currentPage = this.paginationConfig.current_page;
      }
    }
  }

  /**
   * Navigates to the previous page in the pagination.
   */
  goToPrevPage() {
    if (this.currentPage == 1) return;
    this.cutStart -= 1;
    this.cutEnd -= 1;
    this.currentPage--;
    this.goToPage(this.currentPage);
  }

  /**
   * Navigates to the next page in the pagination.
   */
  goToNextPage() {
    if (+this.currentPage >= +this.paginationConfig?.last_page) return;
    this.cutEnd += 1;
    this.cutStart += 1;
    this.currentPage++;
    this.goToPage(this.currentPage);
  }

  /**
   * Checks if the provided page number is valid and emits a new data event after a timeout.
   * @param {number} pageNumber - The page number to check.
   */
  checkPage(pageNumber: number) {
    if (
      pageNumber &&
      pageNumber > 0 &&
      pageNumber <= +this.paginationConfig?.last_page &&
      pageNumber !== this.paginationConfig?.current_page
    ) {
      this.timeout = setTimeout(() => {
        this.newData.emit(pageNumber);
      }, 800);
    }
  }

  /**
   * Fills the component data with the provided result and sets the current page number.
   * @param {any} res - The result data.
   * @param {number} pageNumber - The page number.
   */
  fillData(res: any, pageNumber: number) {
    this.paginationConfig = { ...this.paginationConfig, ...res.meta, formValue: this.paginationConfig?.formValue };
    this.rowData = res.data ? res.data : [];
    this.gridOptions?.api?.setRowData(this.rowData);
    this.pageControl.setValue(pageNumber);
  }
  /**
   * Navigates to the specified page and determines the range of displayed pages.
   * @param {number} page - The target page number.
   */
  goToPage(page: number) {
    this.determineRange(page);
    this.currentPage = page;
    this.newData.emit(page);
  }

  /**
   * Determines the start index of displayed pages based on the current page.
   * @param {number} page - The current page.
   */
  determineStart(page: number) {
    this.cutStart = Math.ceil(page / 3) * 3 - 3;
  }

  /**
   * Determines the end index of displayed pages based on the current page.
   * @param {number} page - The current page.
   */
  determineEnd(page: number) {
    this.cutEnd = Math.ceil(page / 3) * 3;
  }

  /**
   * Determines the range of displayed pages based on the current page.
   * @param {number} page - The current page.
   */
  determineRange(page: number) {
    this.determineStart(page);
    this.determineEnd(page);
  }
}
