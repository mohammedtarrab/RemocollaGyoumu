import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl } from '@angular/forms';
import { Subject, catchError, debounceTime, distinctUntilChanged, of, switchMap, takeUntil } from 'rxjs';
import { pagination } from 'src/app/core/constants/pagination';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { camelToKebab } from '../../functions/camelToKebabCase';
/** Searchable dropdown for displaying options with the ability to filter */
@Component({
  selector: 'app-searchable-dropdown',
  templateUrl: './searchable-dropdown.component.html',
  styleUrls: ['./searchable-dropdown.component.scss'],
})
export class SearchableDropdownComponent implements OnInit {
  // this property is responsible for showing options details
  @Input() showProperties: string[] = ['nameFamilyKanji', 'nameKanji'];
  // this property is responsible for showing options details
  @Input() label: string = 'label';
  @Input() placeholder: string = 'Search';
  // this property is responsible for form control
  @Input('fControl') fControl: AbstractControl;
  @Input('allUsers') allUsers = false;
  @Input('accessTranslation') accessTranslation;
  // this property is responsible for determine if the field required or not
  @Input('required') required: boolean = false;
  @Input('skipReset') skipReset: boolean = false;
  @Input('apiEndpoint') apiEndpoint: string = 'employee';
  @Input('filterOn') filterOn: string = 'employee_name';
  @Input('currentValue') currentValue = null;
  @Input('isFilterPanel') isFilterPanel = false;
  @Output('clearData') clearData = new EventEmitter<boolean>();
  errorMsg = null;
  page = 1;
  filteredList = [];
  res = [];
  isScrolling = false;
  isLoading = false;
  input$ = new Subject<string>();
  control: FormControl;
  isNotFound: boolean = false;
  inputValue: string = '';
  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService,
    private fb: FormBuilder,
  ) {}
  onDropdownClosed() {
    if (this.isNotFound) this.filteredList.push(this.currentValue);
  }

  ngOnInit(): void {
    // the following code subscribe on every input change to call backend API
    this.input$
      .pipe(
        debounceTime(600),
        distinctUntilChanged(),
        switchMap(query => {
          this.isLoading = true;
          this.page = 1;
          this.isNotFound = false;
          this.errorMsg = null;
          return this.getList(query).pipe(
            takeUntil(this.input$),
            catchError(error => {
              this.filteredList = [];
              const flag: string = error.error.flag;
              this.errorMsg = camelToKebab(flag);
              return of([]);
            })
          );
        })
      )
      .subscribe({
        next: list => {
          this.isNotFound = false;
          this.isLoading = false;
          if (!list || list === undefined || list === null || list.length === 0 || list.data.length === 0) {
            this.filteredList = [];
            this.isLoading = false;
            this.isNotFound = true;
            this.errorMsg = 'no-data';
            return;
          }
          if (!list.data) {
            this.res = list;
            this.separate(list);
          } else {
            this.filteredList = list.data || [];
            this.res = list.data;
          }
          this.fControl.markAsTouched();
          if (this.filteredList.length == 0) {
            if (this.apiEndpoint == 'employee') {
              this.errorMsg = 'no-data';
            }
            this.clearData.next(true);
          }
        },
        error: error => {
          this.filteredList = [];
          this.isLoading = false;
        },
      });
  }
  /**
   * this method is responsible for getting data filter on query
   * @param query
   * @returns
   */
  getList(query) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(this.apiEndpoint, qs => {
      qs.push(`filter[${this.filterOn}]`, `${query}`);
      qs.push(`page`, `${this.page}`);
      if (this.allUsers) qs.push(`all`, true);
    });
    return this.apiHttpService.get(url, {
      headers: { skip: 'true' },
    });
  }
  /**
   * this method is responsible for selecting the option
   * @param data - the option that you have selected
   */
  optionSelected(data) {
    const item = this.filteredList.find(el => el.id == data.value);
    this.currentValue = item;
    this.showProperties = [item.nameFamilyKanji, item.nameKanji];
  }
  // ngOnChanges(changes: SimpleChanges) {
  //    if (changes['required']?.currentValue === true) {
  //      this.fControl.addValidators([Validators.required]);
  //      this.fControl.updateValueAndValidity();
  //    }
  //    if (changes['v']?.currentValue) {
  //      this.fControl.setValue(changes['v']?.currentValue);
  //    }
  // }
  /**
   * this method is responsible for resetting all the fields
   */
  resetAllFields() {
    this.inputValue = '';
    this.page = 1;
    this.isNotFound = false;
    this.filteredList = [];
  }
  initApi() {
    this.errorMsg = null;
    this.resetAllFields();
    const url = this.apiEndpointsService.createUrlWithQueryParameters(this.apiEndpoint, qs => {
      // if (this.myControl.value) {
      //   let filterValue = '';
      //   for (let property of this.showProperties) {
      //     filterValue += this.myControl.value[property] + ' ';
      //   }
      //   qs.push(`filter[${this.filterOn}]`, `${filterValue}`);
      // }
      // qs.push('page', this.page);
      if (this.allUsers) qs.push(`all`, true);
    });
    this.isLoading = true;
    this.apiHttpService
      .get(url, {
        headers: { skip: 'true' },
      })
      .pipe(takeUntil(this.input$))
      .subscribe({
        next: res => {
          if (res.length === 0 || !res || res?.data?.length === 0) {
            this.filteredList = [];
            this.isLoading = false;
            this.errorMsg = 'no-data';
            return;
          }
          this.isLoading = false;
          if (!res.data) {
            this.res = res;
            this.separate(res);
          } else {
            this.filteredList = res.data;
            this.res = res.data;
          }
        },
        error: error => {
          this.filteredList = [];
          this.res = [];
          this.isLoading = false;
          if (error.status == 422) {
            const flag: string = error.error.flag;
            this.errorMsg = camelToKebab(flag);
          }
          if (error.status === 404) {
            this.errorMsg = 'no-data';
          }
        },
      });
  }
  /**
   * this method is responsible for infinite scroll pagination
   * @param e - scroll event
   */
  separate(array: any[]) {
    array.forEach(e => {
      const rest = (({ employee, ...rest }) => rest)(e);
      this.filteredList.push({ ...rest, ...e.employee });
    });
  }
  onScroll(e) {
    if (this.res.length < pagination.limit) return;
    if (!this.isScrolling) {
      this.isScrolling = true;
      this.page++;
      const url = this.apiEndpointsService.createUrl(
        `${this.apiEndpoint}?filter[${this.filterOn}]=${this.inputValue}&page=${this.page}`
      );
      this.apiHttpService
        .get(url, {
          headers: { skip: 'true' },
        })
        .subscribe({
          next: res => {
            this.isScrolling = false;
            if (!res.data) {
              this.res = res;
              this.separate(res);
            } else {
              this.filteredList = [...this.filteredList, ...res.data];
              this.res = res.data;
            }
          },
          error: error => {
            this.isScrolling = false;
          },
        });
    }
  }
  /**
   * this method is called on every input event in the input control and it is used to emit to input$
   * @param event - input event
   */
  onInput(event) {
    this.input$.next(event.target.value);
    this.inputValue = event.target.value;
    // if (!this.skipReset) this.fControl.reset('', { emitEvent: false });
  }
  // getArrFromResponse(res) {
  //   if (res?.data) {
  //     for (let key in res?.data) {
  //       if (res?.data[key] instanceof Array) {
  //         return res?.data[key];
  //       }
  //     }
  //   } else {
  //     for (let key in res) {
  //       if (res[key] instanceof Array) {
  //         return res[key];
  //       }
  //     }
  //   }
  // }

  /**
   * this method is responsible for getting the control
   */
  get getControl() {
    return this.fControl as FormControl;
  }
}
