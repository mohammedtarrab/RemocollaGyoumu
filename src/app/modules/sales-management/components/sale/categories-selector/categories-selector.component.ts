import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { Subject, debounceTime, switchMap, distinctUntilChanged, of, takeUntil, catchError } from 'rxjs';
import { availableRoutes } from 'src/app/core/constants/routes';
import { SalesManagementService } from '../../../services/sales-management.service';
/** Component for selecting categories with serachbar for categories */
@Component({
  selector: 'm34-categories-selector',
  templateUrl: './categories-selector.component.html',
  styleUrls: ['./categories-selector.component.scss'],
})
export class CategoriesSelectorComponent implements OnInit, OnChanges {
  @Input('customer') customer;
  @Input('categoryNodes') categoryNodes;
  @Input('saleId') saleId: number;
  searchControl = new UntypedFormControl(null, []);
  accessTranslation = availableRoutes.salesManagement + '.' + availableRoutes.salesList;
  selectedNode = null;
  isLoading: boolean = false;
  isScrolling: boolean = false;
  filteredList = [];
  searchedNodes = null;
  isEmpty = false;
  input$ = new Subject<string>();

  constructor(private salesManagementService: SalesManagementService) {}

  /**
   * Initializes the input stream for handling search events.
   */
  ngOnInit(): void {
    this.input$
      .pipe(
        debounceTime(600),
        distinctUntilChanged(),
        switchMap(() => {
          this.isEmpty = false;
          this.filteredList = [];
          if (this.searchedNodes) this.searchedNodes = null;
          if (this.searchControl.value == '') (this.customer as UntypedFormControl).setValue(null);
          if (this.searchControl.value && this.searchControl.valid) {
            this.isLoading = true;
            return this.salesManagementService.searchCategory(this.searchControl.value).pipe(
              takeUntil(this.input$),
              catchError(() => {
                return of([]);
              })
            );
          }
          return of([]);
        })
      )
      .subscribe({
        next: ({ categories }) => {
          this.filteredList = categories;
          this.isLoading = false;
        },
        error: error => {
          if (error.status == 422) {
            this.isLoading = false;
            this.isEmpty = true;
          }
        },
      });
  }

  /**
   * Sets a timeout to update the searched nodes after a delay.
   * @param {SimpleChanges} changes - Object containing changes to @Input(categoryNodes) properties.
   */
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['categoryNodes'] && changes['categoryNodes']?.currentValue) {
      setTimeout(() => {
        this.searchedNodes = changes['categoryNodes'].currentValue;
      }, 500);
    }
  }

  /**
   * Event handler for when an option is selected from the autocomplete dropdown.
   * @param {any} event - The selected option event.
   */
  optionSelected(event) {
    this.searchedNodes = event.option.value;
  }
  /**
   * Selects a node from the category list.
   * @param {any} node - The selected category node.
   */
  selectNode(node): void {
    this.selectedNode = { ...node };
  }

  /**
   * Event handler for the input value changes.
   * Triggers the input stream with the new search value.
   * @param {string} searchValue - The new search value.
   */
  onInput(searchValue: string): void {
    this.input$.next(searchValue);
  }

  /**
   * Resets the search and clears the selected category.
   */
  resetSearch(): void {
    (this.customer as UntypedFormControl).setValue(null);
    this.isEmpty = false;
    this.filteredList = [];
    this.searchControl.setValue('');
    if (this.searchedNodes) {
      this.searchedNodes = null;
    } else {
      if (this.searchedNodes == null) {
        this.searchedNodes = false;
      } else {
        this.searchedNodes = null;
      }
    }
  }

  /**
   * Displays the name of the category for rendering in the UI.
   * @param {Array} data - The category data.
   * @returns {string | null} - The name of the last category in the data array, or null if not available.
   */
  displayCategory(data: Array<any>): string | null {
    if (data) return data[data.length - 1]?.id ? data[data.length - 1]?.name : null;
    return null;
  }

  /**
   * Event handler for when a category from the fourth level is selected.
   * Sets the value of the customer form control.
   * @param {any} categoryFour - The selected category from the fourth level.
   */
  categoryFourSelected(categoryFour): void {
    (this.customer as UntypedFormControl).setValue(categoryFour);
  }
}
