import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl } from '@angular/forms';
import { Observable, Subscription } from 'rxjs';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { pagination } from 'src/app/core/constants/pagination';
import { QueryParams } from 'src/app/shared/interfaces/query.interface';
import { DashboardService } from '../../../services/dashboard.service';
import { Entry } from '../../../interfaces/entry.interface';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import * as moment from 'moment';
import { CustomLoaderService } from 'src/app/shared/services/custom-loader.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { Task } from '../../../interfaces/task.interface';
import { M23SharedService } from '../../../services/m23-shared.service';
import { ActivatedRoute } from '@angular/router';
import { SearchBarComponent } from 'src/app/shared/components/search-bar/search-bar.component';

@Component({
  selector: 'app-my-entries',
  templateUrl: './my-entries.component.html',
  styleUrls: ['./../projects-dashboard.component.scss', './my-entries.component.scss'],
  providers: [CustomLoaderService],
})
export class MyEntriesComponent implements OnInit, OnChanges, OnDestroy {
  @Input('isFilter') isFilter = true;
  @Input('entries') entries;
  @Input('allProjects') allProjects;
  // @ViewChild(SearchBarComponent) searchBarComponent: SearchBarComponent;

  entries$: Observable<Entry[]>;
  sub$: Subscription;
  entrySub$: Subscription;
  isLoading = false;
  searchControl: UntypedFormControl = this.fb.control(null);
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsDashboard;
  page = 1;
  response = [];
  memberEntries: Entry[];
  tasks: Task[];
  projects: any[];
  paginationConfig: QueryParams = { current_page: 1, last_page: 1 };
  listOfInputs = {
    task: { name: 'task-name', type: 'input', control: 'task' },
    project: { name: 'project-name', type: 'input', control: 'project' },
    type: {
      name: 'entry-type',
      type: 'enum',
      control: 'type',
      data: [
        { value: 1, key: 'administration' },
        { value: 2, key: 'research' },
        { value: 3, key: 'development' },
      ],
      translate: true,
    },
    date: { name: 'date-range', type: 'date_picker_range', control: 'datePickerRange' },
  };
  entriesUrl = '';
  memberId: string = '';
  fromDashboard: boolean = true;

  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService,
    private fb: UntypedFormBuilder,
    public dashboardService: DashboardService,
    private customLoaderService: CustomLoaderService,
    private dialog: DialogService,
    private m23SharedService: M23SharedService,
    route: ActivatedRoute
  ) {
    this.fromDashboard = route.snapshot.url.toString() === 'entries';
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['entries']?.currentValue) this.memberEntries = changes['entries'].currentValue;
    if (changes['allProjects']?.currentValue) this.projects = changes['allProjects']?.currentValue;
  }

  ngOnInit(): void {
    this.memberId = this.dashboardService.memberId ? `/${this.dashboardService.memberId}` : '';
    this.entriesUrl = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/dashboard/entries' + this.memberId,
      (qs: QueryStringParameters) => {
        qs.push('limit', pagination.gridLimit);
      }
    );

    this.sub$ = this.dashboardService.entryId.subscribe(result => {
      if (result) this.catchSelectedEntry(result);
    });

    this.entrySub$ = this.m23SharedService.newTimerEntry.subscribe({
      next: (res: any) => {
        if (res && res.entry && res.entry?.id) this.memberEntries.unshift(res.entry);
      },
    });

    if (this.fromDashboard) this.getAllMemberEntries();
  }

  getAllMemberEntries() {
    this.dashboardService.getAllEntries(this.entriesUrl).subscribe(res => {
      this.memberEntries = this.response = res.entries;
      this.dashboardService.countEntries = res.countEntries;
      this.tasks = res.tasks;
      this.projects = res.projects;
    });
  }

  searchEntryName(text: string) {
    this.customLoaderService.showLoader();
    this.searchControl.setValue(text);
    this.page = 1;
    if (this.paginationConfig.filter) this.paginationConfig.filter.title = text;
    this.getSearchedEntries().subscribe({
      next: list => {
        this.customLoaderService.hideLoader();
        this.memberEntries = list?.entries;
        this.response = list?.entries;
        this.dashboardService.countEntries = list.countEntries;
      },
      error: () => {
        this.customLoaderService.hideLoader();
        this.searchControl.setValue('');
        // this.searchBarComponent.clearControl()
        return;
      },
    });
  }

  getSearchedEntries() {
    this.entriesUrl = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/dashboard/entries' + this.memberId,
      (qs: QueryStringParameters) => {
        const filter = this.paginationConfig.filter;
        if (filter) {
          qs.push('limit', pagination.gridLimit);
          qs.push('page', 1);
          for (const key in filter) {
            if (filter[key] && typeof filter[key] !== 'object') {
              qs.push(`filter[${key}]`, filter[key]);
            } else if (key === 'datePickerRange' && filter[key].start && filter[key].end)
              qs.push(
                `filter[${key}]`,
                `${this.simplifyDate(filter[key].start)},${this.simplifyDate(filter[key].end)}`
              );
          }
        } else if (this.searchControl.value) {
          qs.push('filter[title]', this.searchControl.value);
        }
      }
    );
    return this.apiHttpService.get(this.entriesUrl, {
      headers: { skip: 'true' },
    });
  }

  onScroll(e) {
    if (this.response.length < pagination.gridLimit) return;
    if (!this.isLoading) {
      this.isLoading = true;
      this.entriesUrl = this.apiEndpointsService.createUrlWithQueryParameters(
        'project-management/dashboard/entries' + this.memberId,
        (qs: QueryStringParameters) => {
          qs.push('limit', pagination.gridLimit);
          qs.push('page', ++this.page);
        }
      );
      this.apiHttpService
        .get(this.entriesUrl, {
          headers: { skip: 'true' },
        })
        .subscribe({
          next: res => {
            this.memberEntries = [...this.memberEntries, ...res.entries];
            this.response = res.entries;
            this.isLoading = false;
          },
          error: error => {
            this.isLoading = false;
          },
        });
    }
  }

  updateFilter(e) {
    this.catchFilterData(e?.formValue);
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'project-management/dashboard/entries' + this.memberId,
      (qs: QueryStringParameters) => {
        const filter = this.paginationConfig.filter;
        qs.push('limit', pagination.gridLimit);
        qs.push('page', this.page);
        for (const key in filter) {
          if (filter[key] && typeof filter[key] !== 'object') {
            qs.push(`filter[${key}]`, filter[key]);
          } else if (key === 'datePickerRange' && filter[key].start && filter[key].end)
            qs.push(`filter[${key}]`, `${this.simplifyDate(filter[key].start)},${this.simplifyDate(filter[key].end)}`);
        }
      }
    );
    this.entriesUrl = url;
    this.getAllMemberEntries();
  }

  catchFilterData(formValue) {
    this.paginationConfig.filter = { ...formValue, title: this.searchControl.value };
    this.paginationConfig = { ...this.paginationConfig, reset: true, current_page: 1 };
  }

  simplifyDate(inputDateString: Date): string {
    return moment(inputDateString).format('YYYY-MM-DD');
  }

  catchSelectedEntry(selectedEntry: { id: number; type: 'delete' | 'update'; updatedData?: Entry }) {
    if (this.memberEntries) {
      const index = this.memberEntries.findIndex(entry => {
        return entry.id === selectedEntry.id;
      });
      if (selectedEntry.type === 'delete') this.memberEntries.splice(index, 1);
      else if (selectedEntry.type === 'update') {
        this.memberEntries[index] = selectedEntry.updatedData;
      }
    }
  }
  ngOnDestroy(): void {
    this.dashboardService.countEntries = null;
    this.m23SharedService.newTimerEntry.next(null);
    this.sub$.unsubscribe();
    this.entrySub$.unsubscribe();
  }
}
