import { Component, OnInit, Input, ElementRef, ViewChild } from '@angular/core';
import { UntypedFormControl, Validators } from '@angular/forms';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { catchError, debounceTime, distinctUntilChanged, filter, map, switchMap } from 'rxjs/operators';
import { pagination } from 'src/app/core/constants/pagination';
import { AutocompleteValidator } from '../../validators/autocomplete.validator';
import { Subject, fromEvent, of } from 'rxjs';
import { WhiteSpaceValidator } from '../../validators/whiteSpace.validator';

@Component({
  selector: 'app-search-list',
  templateUrl: './search-list.component.html',
  styleUrls: ['./search-list.component.scss'],
})
export class SearchListComponent implements OnInit {
  control: UntypedFormControl;
  @Input('fControl') fControl: UntypedFormControl;
  @Input('apiEndpoint') apiEndpoint: string;
  @Input('filterOn') filterOn: string;
  @Input('accessTranslation') accessTranslation;
  @Input('name') name;
  @ViewChild('input') input: ElementRef;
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
    this.control.setErrors(null);
    const url = this.apiEndpointsService.createUrl(this.apiEndpoint);
    return this.apiHttpService
      .get(url + `?filter[${this.filterOn}]=${query}&page=${this.page}`, {
        headers: { skip: 'true' },
      })
      .pipe(
        catchError(error => {
          this.filteredList = [];
          this.res = [];
          this.isLoading = false;
          if (error.status == 422) {
            const flag: string = error.error.flag;
            const er = {};
            er[`${flag}`] = true;
            this.control.setErrors(er);
            this.control.markAsTouched();
          }
          return 'error';
        })
      );
  }
  optionSelected(data) {
    this.fControl.setValue(data.option.value.id);
  }
  ngOnInit(): void {
    this.control = new UntypedFormControl(null, [AutocompleteValidator.isValid]);
    this.control.setValue(this.fControl.value);
    this.fControl.setValue(this.control.value?.id);
    this.control.valueChanges.subscribe(data => {
      if (typeof data !== 'object') {
        this.fControl.setValue(null);
      }
    });
    this.input$
      .pipe(
        debounceTime(500), // wait for 100ms of inactivity
        distinctUntilChanged(), // only emit when the value has changed
        switchMap(query => {
          this.isLoading = true;
          this.page = 1;
          return this.getList(query);
        }) // fetch users from the server
      )
      .subscribe({
        next: list => {
          if (list.calendars) {
            this.filteredList = list?.calendars;
            this.res = list?.calendars;
          } else if (list?.employee) {
            this.filteredList = list?.employee;
            this.res = list?.employee;
          }
          // this.s = list?.employee;
          this.isLoading = false;
        },
        error: error => {
          this.filteredList = [];
          this.isLoading = false;
        },
      });
  }
  displayUser(item): string {
    if (item?.summary !== undefined) {
      return item ? item.summary : '';
    } else {
      return item ? item.nameFamilyKanji + ' ' + item.nameKanji : '';
    }
  }
  initApi() {
    this.control.setErrors(null);
    if (this.filteredList.length == 0 && !this.control.value) {
      const url = this.apiEndpointsService.createUrl(`${this.apiEndpoint}?page=${this.page}`);
      this.isLoading = true;
      this.apiHttpService
        .get(url, {
          headers: { skip: 'true' },
        })
        .subscribe({
          next: res => {
            if (res.calendars) {
              this.filteredList = res?.calendars;
              this.res = res?.calendars;
            } else {
              this.filteredList = res?.employee;
              this.res = res?.employee;
            }
            this.isLoading = false;
          },
          error: error => {
            this.filteredList = [];
            this.res = [];
            this.isLoading = false;
            if (error.status == 422) {
              const flag: string = error.error.flag;
              const er = {};
              er[`${flag}`] = true;
              this.control.setErrors(er);
              this.control.markAsTouched();
            }
          },
        });
    }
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
