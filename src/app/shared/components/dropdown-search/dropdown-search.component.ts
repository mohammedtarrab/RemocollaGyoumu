import { Component, Input, OnInit, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap, catchError, of, Subject } from 'rxjs';
import { pagination } from 'src/app/core/constants/pagination';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
/**
 * Shared dropdown select with search feature.
 */
@Component({
  selector: 'dropdown-search',
  templateUrl: './dropdown-search.component.html',
  styleUrls: ['./dropdown-search.component.scss'],
})
export class DropdownSearchComponent implements OnInit, OnChanges {
  /** @input fControl - Form control representing the selected value. */
  @Input('fControl') fControl: AbstractControl;
  /** @input value - Form control representing the selected value. */
  @Input('value') value: AbstractControl;
  /** @input accessTranslation - Translation key for accessing translations. */
  @Input('accessTranslation') accessTranslation: any;
  /** @input name - The name of the dropdown. */
  @Input('name') name: string;
  /** @input disabled - Indicates whether the dropdown is disabled. Default is false. */
  @Input('disabled') disabled: boolean = false;
  /** @input required - Indicates whether the dropdown is required. Default is false. */
  @Input('required') required: boolean = false;
  /** @input apiEndpoint - The API endpoint to fetch data for the dropdown. */
  @Input('apiEndpoint') apiEndpoint: string;
  /** @input selectedItem - The currently selected item in the dropdown. */
  @Input('selectedItem') selectedItem: any;
  /** @input queryParams - Additional query parameters for the API request. */
  @Input('queryParams') queryParams: { name: string; value: any }[];
  /** @output clearData - Event emitted when data should be cleared. */
  @Output('clearData') clearData = new EventEmitter<boolean>();
  /** @output optionSelected - Event emitted when an option is selected. */
  @Output('optionSelected') optionSelectSetter = new EventEmitter<any>();
  /** @property filterOn - Key used for filtering items. Default is 'name'. */
  filterOn: string = 'name';
  /** @property myControl - Reactive form control for the search input. */
  myControl = this.fb.control(null, []);
  /** @property page - Current page for pagination. */
  page = 1;
  /** @property filteredList - List of filtered items. */
  filteredList = [];
  /** @property res - List of items from the API response. */
  res = [];
  /** @property isScrolling - Indicates whether the user is scrolling. */
  isScrolling = false;
  /** @property isLoading - Indicates whether data is being loaded from the API. */
  isLoading = false;
  /** @property input$ - Subject for handling user input. */
  input$ = new Subject<string>();

  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService,
    private fb: FormBuilder
  ) {}

  /**
   * Initializes the component and sets up subscriptions.
   */
  ngOnInit(): void {
    this.input$
      .pipe(
        debounceTime(600),
        distinctUntilChanged(),
        switchMap(query => {
          this.isLoading = true;
          this.page = 1;
          return this.getList(query).pipe(
            catchError(err => {
              return of([]);
            })
          );
        })
      )
      .subscribe({
        next: list => {
          this.filteredList = list.data || [];
          this.res = list.data;
          this.isLoading = false;
          if (this.filteredList.length === 0) {
            if (!this.fControl.value) {
              this.myControl.setErrors({ not_data_to_show: true });
              this.myControl.markAsTouched();
            } else {
              this.filteredList.push(this.selectedItem);
            }
          }
        },
        error: error => {
          this.filteredList = [];
          this.isLoading = false;
        },
      });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['required']?.currentValue === true) {
      this.myControl.addValidators([Validators.required]);
      this.myControl.updateValueAndValidity();
    }
    if (changes['disabled']) {
      changes['disabled'].currentValue === true ? this.myControl.disable() : this.myControl.enable();
    }
    if (changes['fControl']?.currentValue) {
      if (!changes['fControl']?.currentValue.value) {
        this.fControl.reset(null, { emitEvent: false });
        this.myControl.setValue(null);
        this.filteredList = [];
        this.res = [];
      } else if (changes['fControl']?.currentValue.value) {
        this.filteredList.push(this.selectedItem);
        this.myControl.patchValue(this.selectedItem);
      }
    }
    if (changes['value']) {
      if (changes['value'].currentValue === null) {
        this.fControl.reset(null, { emitEvent: false });
        this.myControl.setValue(null);
        this.filteredList = [];
        this.res = [];
        this.myControl.markAsUntouched();
      }
    }
    if (changes['selectedItem']) {
      if (!changes['selectedItem'].currentValue) {
        this.fControl.reset(null);
        this.myControl.reset(null);
      } else if (changes['selectedItem'].currentValue) {
        if (this.fControl.value) {
          this.filteredList.push(changes['selectedItem'].currentValue);
          this.myControl.patchValue(changes['selectedItem'].currentValue);
        }
      }
    }
  }

  /**
   * Handles the selection of a dropdown option.
   * @param {any} data - Data containing the selected option.
   */
  optionSelected(data) {
    this.optionSelectSetter.emit(data.option.value);
    this.fControl.setValue(data.option.value);
  }

  /**
   * Returns the display value for a dropdown option.
   * @param {any} item - Dropdown option.
   * @returns {string} - Display value for the dropdown option.
   */
  displayOptionName(item): string {
    return item?.name;
  }

  /**
   * Handles user input for the search feature.
   * @param {Event} event - Input event.
   */
  inputControl(event) {
    this.input$.next(event.target.value);
    this.fControl.reset('', { emitEvent: false });
  }

  /**
   * Initializes the API by fetching data based on the initial state.
   */
  initApi() {
    this.filteredList = [];
    const url = this.apiEndpointsService.createUrlWithQueryParameters(this.apiEndpoint, qs => {
      qs.push('page', this.page);
      if (this.queryParams)
        this.queryParams.forEach(q => {
          if (q?.value) {
            if (this.myControl?.value) qs.push(`filter[${this.filterOn}]`, `${this.myControl.value?.name}`);
            if (q.name === 'ex_id') {
              qs.push(q.name, typeof q.value === 'object' ? q.value.id : q.value);
            } else qs.push(q?.name, q?.value);
          }
        });
    });
    this.isLoading = true;
    this.apiHttpService
      .get(url, {
        headers: { skip: 'true' },
      })
      .subscribe({
        next: res => {
          this.filteredList = res.data;
          this.res = res.data;
          this.isLoading = false;
          if (this.filteredList.length === 0) {
            if (!this.fControl.value) {
              this.myControl.setErrors({ not_data_to_show: true });
              this.myControl.markAsTouched();
            } else if (this.selectedItem) {
              this.filteredList.push(this.selectedItem);
            }
          }
        },
        error: error => {
          this.filteredList = [];
          this.res = [];
          this.isLoading = false;
        },
      });
  }

  /**
   * Fetches a list from the API based on a query and additional parameters.
   * @param {string} query - Search query.
   * @returns {Observable<any>} - Observable containing the API response.
   */
  getList(query) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(this.apiEndpoint, qs => {
      if (query) qs.push(`filter[${this.filterOn}]`, `${query}`);
      qs.push(`page`, `${this.page}`);
      this.queryParams?.forEach(q => {
        if (q.value) {
          if (q.name === 'ex_id') {
            qs.push(q.name, typeof q.value === 'object' ? q.value.id : q.value);
          } else qs.push(q?.name, q?.value);
        }
      });
    });
    return this.apiHttpService.get(url, {
      headers: { skip: 'true' },
    });
  }

  /**
   * Handles the scroll event and triggers additional API requests for pagination.
   * @param {Event} e - Scroll event.
   */
  onScroll(e) {
    if (this.res.length < pagination.limit) return;
    if (!this.isScrolling) {
      this.isScrolling = true;
      const url = this.apiEndpointsService.createUrlWithQueryParameters(this.apiEndpoint, qs => {
        if (this.myControl?.value) qs.push(`filter[${this.filterOn}]`, `${this.myControl.value?.name}`);
        qs.push(`page`, `${this.page + 1}`);
        if (this.queryParams)
          this.queryParams.forEach(q => {
            if (q.value) {
              if (q.name === 'ex_id') {
                qs.push(q.name, typeof q.value === 'object' ? q.value.id : q.value);
              } else qs.push(q?.name, q?.value);
            }
          });
      });
      this.apiHttpService
        .get(url, {
          headers: { skip: 'true' },
        })
        .subscribe({
          next: res => {
            this.page++;
            this.filteredList = [...this.filteredList, ...res.data];
            this.res = res.data;
            this.isScrolling = false;
            if (this.filteredList.length === 0) {
              if (!this.fControl.value) {
                this.myControl.setErrors({ not_data_to_show: true });
                this.myControl.markAsTouched();
              } else if (this.selectedItem) {
                this.filteredList.push(this.selectedItem);
              }
            }
          },
          error: error => {
            this.myControl.setErrors({ not_data_to_show: true });
            this.isScrolling = false;
          },
        });
    }
  }
}
