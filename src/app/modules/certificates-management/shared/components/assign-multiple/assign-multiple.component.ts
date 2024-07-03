import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import * as moment from 'moment';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { Subject, debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { pagination } from 'src/app/core/constants/pagination';
import { HighlightSpanKind } from 'typescript';
@Component({
  selector: 'm10-assign-multiple',
  templateUrl: './assign-multiple.component.html',
  styleUrls: ['./assign-multiple.component.scss'],
})
export class AssignMultipleComponent implements OnInit, OnChanges {
  @Input('resetMapIds') resetMapIds;
  @Input('accessTranslation') accessTranslation: string;
  @Input('placeholder') placeholder: string;
  @Input('searchApiEndPoint') searchApiEndPoint: string;
  @Input('forms') forms: {
    formGroup: FormGroup;
    formArray: FormArray;
    formArrayControls: any;
    formArrayName: string;
  };
  @Input('updateFormArray') updateFormArray;
  @Input('filterOn') filterOn;
  @Input('disabled') disabled = false;
  @Input('arrayLength') arrayLength: number;
  @ViewChild('itemsWrapper') itemsWrapper: ElementRef;
  @Output('selectedCertificates') selectedCertificates = new EventEmitter<any>(null);
  searchControl: FormControl = new FormControl(null);
  mapIds = new Map();
  dataList = [];
  searchLoader: boolean = false;
  isLoading: boolean = false;
  page = 1;
  searchText$ = new Subject<string>();
  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}
  ngOnInit(): void {
    this.onSearch();
  }
  ngOnChanges(simpleChanges: SimpleChanges) {
    if (simpleChanges['resetMapIds']?.currentValue) {
      this.mapIds = new Map();
      this.onMapsIdsChange();
    }
  }
  getList(skipHeaders?, query?) {
    this.page++;
    let url = this.apiEndpointsService.createUrl(`${this.searchApiEndPoint}?page=${this.page}`);
    if (query) {
      url += `&${this.filterOn}=${query}`;
      url = this.apiEndpointsService.createUrl(`${this.searchApiEndPoint}?${this.filterOn}=${query}&page=${this.page}`);
      return this.apiHttpService.get(url, {
        headers: { skip: 'true' },
      });
    } else if (skipHeaders)
      return this.apiHttpService.get(url, {
        headers: { skip: 'true' },
      });
    else return this.apiHttpService.get(url);
  }
  private onSearch() {
    this.searchText$
      .pipe(
        debounceTime(500),
        distinctUntilChanged(),
        switchMap(query => {
          this.page = 0;
          return this.getList(true, query);
        })
      )
      .subscribe({
        next: res => {
          if (res.certificates) {
            this.arrayLength = res.certificates.length;
            for (let certificate of res.certificates) {
              if (this.mapIds.has(certificate.id)) {
                for (let name of ['isSelected', 'obtainDate', 'certificateNum'])
                  certificate[name] = this.mapIds.get(certificate.id)[name];
              }
            }
            this.updateFormArray(res.certificates);
          } else {
            this.arrayLength = res.employees.length;
            for (let employee of res.employees) {
              if (this.mapIds.has(employee.id)) {
                for (let name of ['isSelected', 'obtainDate', 'certificateNum'])
                  employee[name] = this.mapIds.get(employee.id)[name];
              }
            }
            this.updateFormArray(res.employees);
          }
          this.searchLoader = false;
        },
        error: error => {
          this.searchLoader = false;
        },
      });
  }
  onScrollEnd(event) {
    if (this.arrayLength < pagination.limit) return;
    if (!this.isLoading) {
      this.isLoading = true;
      this.getList(true, this.searchControl.value).subscribe({
        next: res => {
          if (res.certificates) {
            this.updateFormArray([...this.forms.formArray.value, ...res.certificates]);
            this.arrayLength = res.certificates.length;
          } else {
            this.updateFormArray([...this.forms.formArray.value, ...res.employees]);
            this.arrayLength = res.employees.length;
          }
          this.isLoading = false;
        },
        error: error => {
          this.isLoading = false;
        },
      });
    }
  }

  flipStatus(event, group, index) {
    if (event.checked) {
      this.mapIds.set(group.value.id, {
        ...group.value,
      });
    } else if (!event.checked) {
      for (let controlName of ['obtainDate', 'certificateNum']) {
        group.get(controlName).reset();
      }
      this.mapIds.delete(group.value.id);
    }
    this.onMapsIdsChange();
  }
  onChangeCertificateDetail() {
    this.forms.formArray?.value.forEach(group => {
      if (this.mapIds.has(group.id)) {
        this.mapIds.set(group.id, {
          ...group,
          obtainDate: this.dateFormatter(group.obtainDate),
        });
      }
    });
    this.onMapsIdsChange();
  }
  onMapsIdsChange() {
    const selectedCertificates = [];
    this.mapIds.forEach(element => {
      if (element.obtainDate && element.certificateNum) {
        selectedCertificates.push(element);
      }
    });
    this.selectedCertificates.emit(selectedCertificates);
  }
  onInput(event) {
    this.searchLoader = true;
    if (this.itemsWrapper) this.itemsWrapper.nativeElement.scrollTop = 0;
    this.searchText$.next(event.target.value);
  }
  dateFormatter(date) {
    if (!date) return null;
    return typeof date == 'object' ? moment(date).format('yyyy-MM-DD') : null;
  }
}
