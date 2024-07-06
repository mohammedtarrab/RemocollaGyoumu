import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { AbstractControl, FormBuilder, Validators } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged, switchMap, catchError, of } from 'rxjs';
import { pagination } from 'src/app/core/constants/pagination';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

@Component({
  selector: 'm10-employee-search',
  templateUrl: './employee-search.component.html',
  styleUrls: ['./employee-search.component.scss'],
})
export class EmployeeSearchComponent implements OnChanges {
  // control: UntypedFormControl;
  @Input('initialEmployees') initialEmployees;
  @Input('fControl') fControl: AbstractControl;
  @Input('allUsers') allUsers = false;
  @Input('accessTranslation') accessTranslation;
  @Input('v') v;
  @Input('name') name: string;
  @Input('required') required: boolean = false;
  @Input('skipReset') skipReset: boolean = false;
  @Output('clearData') clearData = new EventEmitter<boolean>();
  @Input('apiEndPoint') apiEndpoint: string = 'certificates-management/assign-certificates/employees';

  filterOn: string = 'employeeName';
  myControl = this.fb.control(null, []);
  page = 1;
  filteredList = [];
  res = [];
  isScrolling = false;
  isLoading = false;
  input$ = new Subject<string>();

  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService,
    private fb: FormBuilder
  ) {}
  getList(query) {
    if (!query || query.trim() == '') {
      this.fControl.setValue('');
    }
    const url = this.apiEndpointsService.createUrlWithQueryParameters(this.apiEndpoint, qs => {
      qs.push(`filter[${this.filterOn}]`, `${query}`);
      qs.push(`page`, `${this.page}`);
      if (this.allUsers) qs.push(`all`, true);
    });
    return this.apiHttpService.get(url, {
      headers: { skip: 'true' },
    });
  }

  optionSelected(data) {
    this.fControl.setValue(data.option.value.id);
  }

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
          this.filteredList = list?.employees || [];
          this.res = list?.employees;
          this.isLoading = false;
          this.myControl.markAsTouched();
          if (this.filteredList.length == 0) {
            this.myControl.setErrors({ not_found: true });
            this.clearData.next(true);
          }
        },
        error: error => {
          this.filteredList = [];
          this.isLoading = false;
        },
      });
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['initialEmployees']?.currentValue) {
      this.filteredList = changes['initialEmployees']?.currentValue;
      this.res = changes['initialEmployees']?.currentValue;
    }
    if (changes['required']?.currentValue === true) {
      this.myControl.addValidators([Validators.required]);
      this.myControl.updateValueAndValidity();
    }
    if (changes['v']?.currentValue) {
      this.myControl.setValue(changes['v']?.currentValue);
    }
  }
  displayCustomer(item): string {
    return item ? item?.employeeName : '';
  }

  initApi() {
    this.filteredList = [];
    const url = this.apiEndpointsService.createUrlWithQueryParameters(this.apiEndpoint, qs => {
      qs.push(
        `filter[${this.filterOn}]`,
        `${
          typeof this.myControl.value == 'object'
            ? this.myControl.value.nameFamilyKanji + ' ' + this.myControl.value.nameKanji
            : this.myControl.value
        }`
      );
      qs.push('page', this.page);
      if (this.allUsers) qs.push(`all`, true);
    });
    this.isLoading = true;
    this.apiHttpService
      .get(url, {
        headers: { skip: 'true' },
      })
      .subscribe({
        next: res => {
          this.filteredList = res?.employees;
          this.res = res?.employees;
          this.isLoading = false;
        },
        error: error => {
          this.filteredList = [];
          this.res = [];
          this.isLoading = false;
        },
      });
  }

  onScroll(e) {
    if (this.res.length < pagination.limit) return;
    if (!this.isScrolling) {
      this.isScrolling = true;
      this.page++;
      const url = this.apiEndpointsService.createUrl(
        `${this.apiEndpoint}?filter[${this.filterOn}]=${this.myControl.value ? this.myControl.value : ''}&page=${
          this.page
        }`
      );
      this.apiHttpService
        .get(url, {
          headers: { skip: 'true' },
        })
        .subscribe({
          next: res => {
            this.filteredList = [...this.filteredList, ...res?.employees];
            this.res = res?.employees;
            this.isScrolling = false;
          },
          error: error => {
            this.isScrolling = false;
          },
        });
    }
  }

  inputControl(event) {
    this.input$.next(event.target.value);
    if (!this.skipReset) this.fControl.reset('', { emitEvent: false });
  }
}
