import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { pagination } from 'src/app/core/constants/pagination';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
/** NOT Implemented */
@Component({
  selector: 'm34-customer-selector',
  templateUrl: './customer-selector.component.html',
  styleUrls: ['./customer-selector.component.scss'],
})
export class CustomerSelectorComponent implements OnInit {
  @Input('accessTranslation') accessTranslation;
  @Input('fControl') fControl;
  control: UntypedFormControl;
  apiEndpoint: string = 'sales-management/sale/searchCustomer';
  filterOn: string = 'customer_name';
  page = 1;
  filteredList = [];
  res = [];
  isScrolling = false;
  isLoading = false;
  input$ = new Subject<string>();

  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}

  getList(query) {
    const url = this.apiEndpointsService.createUrl(this.apiEndpoint);
    return this.apiHttpService.get(url + `?filter[${this.filterOn}]=${query}&page=${this.page}`, {
      headers: { skip: 'true' },
    });
  }

  ngOnInit(): void {
    this.input$
      .pipe(
        debounceTime(500),
        distinctUntilChanged(),
        switchMap(query => {
          this.isLoading = true;
          this.page = 1;
          return this.getList(query);
        })
      )
      .subscribe({
        next: list => {
          this.filteredList = list?.customers;
          this.res = list?.customers;
          this.isLoading = false;
        },
        error: error => {
          this.filteredList = [];
          this.res = [];
          this.isLoading = false;
        },
      });
  }

  displayCustomer(item): string {
    return item ? item?.name : '';
  }

  initApi() {
    this.filteredList = [];
    const url = this.apiEndpointsService.createUrl(
      `${this.apiEndpoint}?filter[${this.filterOn}]=${
        typeof this.fControl.value == 'object' ? this.fControl.value.name : this.fControl.value
      }&page=${this.page}`
    );
    this.isLoading = true;
    this.apiHttpService
      .get(url, {
        headers: { skip: 'true' },
      })
      .subscribe({
        next: res => {
          this.filteredList = res?.customers;
          this.res = res?.customers;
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
        `${this.apiEndpoint}?filter[${this.filterOn}]=${this.control.value ? this.control.value : ''}&page=${this.page}`
      );
      this.apiHttpService
        .get(url, {
          headers: { skip: 'true' },
        })
        .subscribe({
          next: res => {
            this.filteredList = [...this.filteredList, ...res.employee];
            this.res = res.employee;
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
  }
}
