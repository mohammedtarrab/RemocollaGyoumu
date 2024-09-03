import { Component, OnInit, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { Subject, debounceTime, distinctUntilChanged, map, switchMap } from 'rxjs';
import { AbstractControl, FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { FieldLengthValidator } from '../../validators/must-length-fit.validator';
import { CharterService } from 'src/app/modules/project-management/services/charter.service';
/**
 * provides a component for selecting multiple items with a search functionality.
 */
@Component({
  selector: 'app-multi-select-search-list',
  templateUrl: './multi-select-search-list.component.html',
  styleUrls: ['./multi-select-search-list.component.scss'],
})
export class MultiSelectSearchListComponent implements OnInit {
  /**
   * Placeholder text for the search input.
   */
  @Input() placeholder: string;

  /**
   * Array of selected employees.
   */
  @Input() selectedEmployees: any[];

  /**
   * Name property for the component.
   */
  @Input() name: string;

  /**
   * Translation access string.
   */
  @Input() accessTranslation: string;

  /**
   * API endpoint for fetching data.
   */
  @Input() apiEndpoint: string = 'employee';

  /**
   * Property to filter on when searching.
   */
  @Input() filterOn: string = 'employee_name';

  /**
   * Background color for the component.
   */
  @Input() color: string = '#e0e0e0';
  /**
   * Event emitter for form validation status.
   */
  @Input() m4_employees: boolean = false;
  @Output() formValid: EventEmitter<boolean> = new EventEmitter<boolean>();

  /**
   * Event emitter for the list of selected items.
   */
  @Output() selectedList: EventEmitter<number[]> = new EventEmitter<number[]>();

  /**
   * Reference to the HTML div element containing the rows.
   */
  @ViewChild('rowsWrapper', { static: true }) rowsWrapper: ElementRef<HTMLDivElement>;

  /**
   * Form group comes from m23
   */
  m23MembersForm: FormGroup;

  /**
   * Array containing the data list.
   */
  dataList: any[] = [];

  /**
   * Array containing the selected items.
   */
  selectedItems: any[] = [];

  /**
   * Current page number.
   */
  page: number = 0;

  /**
   * Loading indicator.
   */
  isLoading: boolean = false;

  /**
   * Array containing received data.
   */
  receivedData: any[] = [];

  /**
   * Subject for handling search text changes.
   */
  searchText$: Subject<string> = new Subject<string>();

  /**
   * Loading indicator for search.
   */
  searchLoader: boolean = false;

  /**
   * Indicates that the component used form M23 module or not
   */
  fromM23 = true;

  /**
   * Getter for the teamMembersControls property.
   * @returns {AbstractControl[]}
   */
  get teamMembersControls(): AbstractControl[] {
    return (this.m23MembersForm.get('members') as FormArray).controls;
  }

  /**
   * Getter for the memberArray property.
   * @returns {FormArray}
   */
  get memberArray(): FormArray {
    return this.m23MembersForm.get('members') as FormArray;
  }

  /**
   * Getter for the mapIds property.
   * @returns {Map<number, any>}
   */
  get mapIds() {
    // return this.charterService.membersMapIds;
    return this.charterService.membersMapIds;
  }

  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService,
    private fb: FormBuilder,
    private charterService: CharterService
  ) {}

  ngOnInit(): void {
    this.initList();
    this.onSearch();
    this.m23MembersForm = this.fb.group({ members: this.fb.array([]) });
    this.m23MembersForm.statusChanges.subscribe((status: string) => {
      this.formValid.emit(status === 'VALID' ? true : false);
    });
    this.selectedList.emit([]);
    this.mapIds.clear();
  }
  // resetSelectedList(): void {
  //   this.selectedList.emit([]);
  // }
  /**
   * Initializes the list by fetching data from the API and filling the data list.
   */
  private initList(): void {
    this.getList().subscribe({
      next: res => {
        if (!res.data.employee) this.dataList = res.data;
        else this.dataList = res.data?.employee;
        this.fillDataList(this.dataList);
        this.receivedData = res.data;
      },
      error: error => {},
    });
  }

  /**
   * Fills the data list by creating form groups for each item in the provided list.
   * @param {any[]} dataList - The list of data items to be processed.
   */
  fillDataList(dataList: any[]) {
    dataList.forEach((e, i) => {
      if (e.id === this.memberArray?.controls[i]?.value?.id) return;
      this.memberArray.push(
        this.fb.group({
          selected: [this.memberArray?.controls[i]?.value?.selected ? true : e.selected?.selected ? true : false],
          number: [e.number],
          id: [e.id],
          // role: [
          //   this.memberArray?.controls[i]?.value?.role
          //     ? this.memberArray?.controls[i]?.value?.role
          //     : e.selected?.role
          //       ? e.selected.role
          //       : null,
          //   [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 20)],
          // ],
          // tecris: [
          //   this.memberArray?.controls[i]?.value?.tecris
          //     ? this.memberArray?.controls[i]?.value?.tecris
          //     : e.selected?.tecris
          //       ? e.selected.tecris
          //       : false,
          // ],
          // responsibilities: [
          //   this.memberArray?.controls[i]?.value?.responsibilities
          //     ? this.memberArray?.controls[i]?.value?.responsibilities
          //     : e.selected?.responsibilities
          //       ? e.selected.responsibilities
          //       : null,
          //   [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100)],
          // ],
          employee: [
            {
              image: e?.image || e?.personalDetail?.image || e?.personalDetails?.image,
              nameFamilyKanji: e.nameFamilyKanji,
              nameKanji: e.nameKanji,
              department: e.department?.name,
            },
          ],
        })
      );
    });

    if (this.selectedEmployees) {
      this.selectedEmployees.forEach((e, i) => {
        this.memberArray.controls
          .find(el => {
            if (el.value.id === e.id) {
              this.mapIds.set(e.id, { ...e, employee: { ...el.value.employee } });
              this.selectedEmployees[i].employee.image = el.value.employee.image;
            }
            return el.value.id === e.id;
          })
          ?.patchValue({
            ...e,
            employee: { ...this.mapIds.get(e.id).employee },
          });
      });
    }
  }

  /**
   * Removes an item from the selected list.
   * @param {any} item - The item to be removed.
   */
  removeItem(item) {
    this.selectedList.emit(this.getSelectedMembers());
  }

  /**
   * Flips the status of an item based on the checkbox state.
   * @param {any} e - The checkbox event.
   * @param {any} item - The item being flipped.
   * @param {number} i - The index of the item.
   */
  flipStatus(e, item, i) {
    if (!this.mapIds) {
      return;
    }
    if (e.checked) {
      this.mapIds.set(item.value.id, {
        role: '',
        responsibilities: '',
        tecris: false,
        number: item.value.number,
        selected: e.checked,
        id: item.value.id,
        employee: {
          ...item?.value?.employee,
        },
      });
    } else if (!e.checked) {
      this.mapIds.delete(item.value.id);
    }
    this.selectedList.emit(this.getSelectedMembers());
  }

  /**
   * Handles the change in member details by updating the map of member IDs.
   */
  // onChangeMemberDetail() {
  //   this.m23MembersForm.get('members').value.forEach(e => {
  //     if (this.mapIds.has(e.id)) {
  //       this.mapIds.set(e.id, {
  //         selected: true,
  //         role: e.role,
  //         responsibilities: e.responsibilities,
  //         tecris: e.tecris,
  //         number: e.number,
  //         id: e.id,
  //         employee: {
  //           ...e?.employee,
  //         },
  //       });
  //     }
  //   });
  //   this.selectedList.emit(this.getSelectedMembers());
  // }

  /**
   * Retrieves the list of selected members based on the map of member IDs.
   * @returns {number[]} - An array of selected member IDs.
   */
  getSelectedMembers() {
    const selectedMembers = [];
    this.mapIds.forEach((key, value) => {
      if (value) {
        selectedMembers.push(key);
      }
    });
    return selectedMembers;
  }

  /**
   * Handles the end of scrolling event by fetching more data if needed.
   * @param {Event} event - The scroll event.
   */
  onScrollEnd(event) {
    if (this.receivedData.length < 10) return;
    if (!this.isLoading) {
      this.isLoading = true;
      this.getList(true)
        .pipe(
          map(res => {
            const employees = res.data;
            employees.forEach(emp => {
              emp.selected = this.mapIds.get(emp.id);
            });
            return employees;
          })
        )
        .subscribe({
          next: res => {
            this.receivedData = res;
            this.dataList = [...this.dataList, ...res];
            this.fillDataList(this.dataList);
            this.isLoading = false;
          },
          error: error => {
            this.isLoading = false;
          },
        });
    }
  }

  /**
   * Handles the input event by initiating a search with a debounce.
   * @param {Event} event - The input event.
   */
  onInput(event) {
    const containerElement = this.rowsWrapper.nativeElement;
    containerElement.scrollTop = 0;
    this.searchText$.next(event.target.value);
  }

  /**
   * Sets up the search functionality with debouncing and handling API requests.
   */
  private onSearch() {
    this.searchText$
      .pipe(
        debounceTime(500),
        distinctUntilChanged(),
        switchMap(query => {
          this.searchLoader = true;
          this.page = 0;
          return this.getList(true, query);
        }),
        map(res => {
          const employees = res.data;
          employees.forEach(emp => {
            emp.selected = this.mapIds.get(emp.id);
          });
          return employees;
        })
      )
      .subscribe({
        next: res => {
          this.dataList = res;
          this.memberArray.clear();
          this.fillDataList(this.dataList);
          this.searchLoader = false;
        },
        error: error => {
          this.searchLoader = false;
        },
      });
  }

  /**
   * Fetches the list of items from the API based on the current page and optional query.
   * @param {boolean} skipHeaders - Indicates whether to skip headers in the request.
   * @param {string} query - Optional search query.
   * @returns {Observable<any>} - An observable containing the API response.
   */
  getList(skipHeaders?, query?) {
    this.page++;
    let url = this.apiEndpointsService.createUrl(`${this.apiEndpoint}?page=${this.page}`);
    if (query) {
      url += `&filter[${this.filterOn}]=${query}`;
      url = this.apiEndpointsService.createUrl(
        `${this.apiEndpoint}?filter[${this.filterOn}]=${query}&page=${this.page}`
      );
      return this.apiHttpService
        .get(url, {
          headers: { skip: 'true' },
        })
        .pipe(
          map(res => {
            if (res.data) {
              const key = Object.keys(res?.data)[Object.keys(res?.data).length - 1];
              return { data: res.data[key] };
            }
            const key = Object.keys(res)[Object.keys(res).length - 1];
            return { data: res[key] };
          })
        );
    } else if (skipHeaders)
      return this.apiHttpService
        .get(url, {
          headers: { skip: 'true' },
        })
        .pipe(
          map(res => {
            if (res.data) {
              const key = Object.keys(res?.data)[Object.keys(res?.data).length - 1];
              return { data: res.data[key] };
            }
            const key = Object.keys(res)[Object.keys(res).length - 1];
            return { data: res[key] };
          })
        );
    else if (this.m4_employees) {
      url = this.apiEndpointsService.createUrlWithQueryParameters(`${this.apiEndpoint}`, qs => {
        qs.push('m4_employees', 1);
        qs.push('page', this.page);
        return this.apiHttpService.get(url).pipe(
          map(res => {
            const key = Object.keys(res)[Object.keys(res).length - 1];
            return { data: res[key] };
          })
        );
      });
    }
    return this.apiHttpService.get(url).pipe(
      map(res => {
        const key = Object.keys(res)[Object.keys(res).length - 1];
        return { data: res[key] };
      })
    );
  }

  /**
   * Checks if an item is selected based on its presence in the selected items array.
   * @param {any} item - The item to be checked.
   * @returns {boolean} - True if the item is selected, false otherwise.
   */
  checkSelected(item): boolean {
    return this.selectedItems.findIndex(el => el.id == item.id) >= 0;
  }
}
