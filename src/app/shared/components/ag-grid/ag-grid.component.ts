import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, GetRowIdParams, GridOptions } from 'ag-grid-community';
import { Subscription } from 'rxjs';
import { QueryParams } from '../../interfaces/query.interface';
import { OverlayComponent } from './overlay/overlay.component';
import { FilterInputsComponent } from '../filter-inputs/filter-inputs.component';
import { UserNameCell } from './cellRenderer/user-name.component';
import { OverPeriodMonthCell } from 'src/app/modules/employee-work-management/shared/cellRenderer/overPeriod.component';
import { StatusMonthCell } from 'src/app/modules/employee-work-management/shared/cellRenderer/status.component';
import { Router, ActivatedRoute } from '@angular/router';
import { isArray } from 'lodash';
/**
 * The parent component that we extend from it in the whole app Ag-Grid tables.
 * It contains the basic configuration for any table.
 */
@Component({
  selector: 'app-ag-grid',
  templateUrl: './ag-grid.component.html',
  styleUrls: ['./ag-grid.component.scss'],
})
export class AgGridComponent extends FilterInputsComponent implements OnInit, OnDestroy {
  private languageSub: Subscription;
  public gridOptions: GridOptions;
  public defaultOption: ColDef;
  public defaultGridOptions: GridOptions;
  public paginationConfig: QueryParams = { current_page: 1, last_page: 1 };
  // private columnsMeta: { tableId: number; state: ColumnState[] };
  private rtr = inject(Router);
  private rt = inject(ActivatedRoute);
  /** We use this to hide the pagination from the route when we use tables without pagination in Ag grid */
  public showPaginate = true;
  // private columnResizeTimer;

  constructor(private translateService: TranslateService) {
    super();
    this.defaultGridOptions = {
      pagination: true,
      paginationPageSize: 15,
    };
    this.defaultOption = {
      resizable: true,
      wrapText: false,
      suppressMovable: true,
      sortable: false,
      unSortIcon: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      //  maxWidth: 200,
      cellStyle: {
        overflow: 'hidden',
        'white-space': 'no-wrap',
        'text-overflow': 'ellipsis',
        'justify-content': 'start',
        'text-align': 'left',
        'padding-left': '15px',
      },
      headerClass: 'headerCell',
    };
  }

  /**
   * Angular lifecycle hook called after the component has been initialized.
   * Performs initial setup, subscribes to language change events,
   * sets configuration, and handles initial navigation based on query parameters.
   */
  ngOnInit(): void {
    // Subscribe to language change events
    this.languageSub = this.translateService.onLangChange.subscribe(event => {
      this.gridOptions?.api?.refreshHeader();
    });

    // Set initial configuration
    this.setConfiguration();

    // Handle initial navigation based on query parameters
    if (!this.rt.snapshot.queryParams['page'] && this.showPaginate) {
      this.rtr.navigate([], {
        relativeTo: this.rt,
        queryParams: { page: this.paginationConfig.current_page },
        queryParamsHandling: 'merge',
      });
    }

    // Check for existing query parameters and update pagination configuration
    if (Object.keys(this.rt.snapshot.queryParams).length >= 1) {
      this.paginationConfig = {
        filter: { ...this.rt.snapshot.queryParams },
        current_page: this.rt.snapshot.queryParams['page'],
      };

      // Parse 'datePickerRange' if present in query parameters
      if (this.rt.snapshot.queryParams['datePickerRange']) {
        this.paginationConfig.filter = {
          ...this.paginationConfig.filter,
          datePickerRange: JSON.parse(this.rt.snapshot.queryParams['datePickerRange']),
        };
      }

      // Remove 'page' from filter and set to null if filter is empty
      delete this.paginationConfig['filter']['page'];
      if (Object.keys(this.paginationConfig['filter']).length === 0) {
        this.paginationConfig['filter'] = null;
      }
    }
  }

  // catchColumnsMeta(columnsMeta) {
  //   this.columnsMeta = columnsMeta;
  //   this.gridOptions.columnApi.applyColumnState({ state: this.columnsMeta.state });
  // }

  /**
   * Handles page navigation.
   * @param {any} page - The page to navigate to.
   */
  handlePage(page: any) {
    if (this.paginationConfig && this.showPaginate) {
      this.paginationConfig = page;
    }
  }

  /**
   * Navigates to the specified page and updates the route.
   * @param {number} page - The target page number.
   */
  catchPagination(page: number) {
    if (this.showPaginate) {
      this.rtr.navigate([], { relativeTo: this.rt, queryParams: { page }, queryParamsHandling: 'merge' });
      this.paginationConfig = { ...this.paginationConfig, current_page: page, reset: false };
    }
  }

  /**
   * Sets the date parameters in the pagination configuration based on the provided date object.
   * Updates the year, month, day, and week in the pagination configuration and resets the page to 1.
   * @param date - The date object containing year, month, day, and week information.
   */
  catchDateParams(date: {
    year?: string | number;
    month?: string | number;
    day?: string | number;
    week?: string | number;
  }): void {
    if (date?.year) {
      this.paginationConfig.year = date.year as string;
      this.paginationConfig.month = date.month as string;
      if (date.day) this.paginationConfig.day = date.day as string;
      if (date.week) this.paginationConfig.week = date.week as number;

      this.paginationConfig = { ...this.paginationConfig, reset: true, current_page: 1 };
    }
  }

  /**
   * Filters out empty values in the provided object and converts date ranges to JSON strings.
   * Sets empty string values to null and handles special cases for date ranges.
   * @param obj - The object to be filtered.
   * @returns The filtered object with empty values removed or converted.
   */
  filterEmptyObjectValues(obj: any): any {
    for (let key in obj) {
      if (obj[key] === '') obj[key] = null;
      if (typeof obj[key] === 'object' && obj[key]?.start && obj[key]?.end) obj[key] = JSON.stringify(obj[key]);
      if (
        typeof obj[key] === 'object' &&
        obj[key] !== null &&
        !isArray(obj[key]) &&
        (!obj[key]?.start || !obj[key]?.end)
      )
        obj[key] = null;
    }
    return obj;
  }

  /**
   * Updates the pagination configuration with the provided form values, resets the page to 1,
   * and navigates to the updated route with merged query parameters.
   * @param formValue - The form values to be set in the pagination configuration.
   */
  catchFilterData(formValue: any): void {
    this.paginationConfig.filter = formValue;
    this.paginationConfig = { ...this.paginationConfig, reset: true, current_page: 1 };
    this.rtr.navigate([], {
      relativeTo: this.rt,
      queryParams: this.filterEmptyObjectValues({ ...formValue }),
      queryParamsHandling: 'merge',
    });
  }

  // onColumnResized(event) {
  //   if (this.columnResizeTimer) clearTimeout(this.columnResizeTimer);
  //   this.columnResizeTimer = setTimeout(() => {
  //     this.gridOptions.columnApi.getColumnState();
  //     /*
  //     use  tableId = this.columnsMeta.tableId to call the api to save the current columns state
  //     */
  //   }, 2000);
  // }

  /** Just to set each Ag-Grid table configuration. */
  setConfiguration() {
    this.gridOptions.getRowId = (params: GetRowIdParams) => {
      return params.data.id;
    };
    // this.gridOptions.onColumnResized = this.onColumnResized.bind(this);
    this.gridOptions.noRowsOverlayComponent = OverlayComponent;
    this.gridOptions.headerHeight = 60;
    this.gridOptions.animateRows = true;
    this.gridOptions.suppressLoadingOverlay = true;
    this.gridOptions.tooltipShowDelay = 0;
    this.gridOptions.enableBrowserTooltips = true;
    this.gridOptions.tooltipMouseTrack = true;
    this.gridOptions.getRowStyle = params => {
      // if (params?.data?.attendance_status == 2 || params?.data?.attendance_status == 'absence') {
      //   return { background: 'rgba(238, 88, 71, 0.15)' };
      // }
      if (params.node.rowIndex % 2 === 0) {
        if (params?.data?.is_holiday) {
          return { background: 'rgba(238, 88, 71, 0.15)' };
        }
        if (params?.data?.attendance_status == 2) {
          return { background: 'rgba(238, 88, 71, 0.15)' };
        }
        if (params.data?.workInsBug) {
          return { background: 'rgb(255 73 73 / 27%)' };
        }
        if (params.data?.frozen === true) {
          return { opacity: '0.6', background: 'transparent' };
        } else {
          return { background: 'transparent' };
        }
      } else {
        if (params?.data?.is_holiday) {
          return { background: 'rgba(238, 88, 71, 0.15)' };
        }
        if (params.data?.workInsBug) {
          return { background: 'rgb(255 73 73 / 27%)' };
        }
        if (params.data?.frozen === true) {
          return { opacity: '0.6', background: '#EBEBEB' };
        } else {
          return { background: '#EBEBEB' };
        }
      }
    };
  }

  /**
   * Translates the tables header names (labels) of a column based on the provided parameters.
   * Uses translation service to get the translated header name.
   * @param parameters - The parameters containing column definition and translation context.
   * @returns The localized header name.
   */
  localizeHeader(parameters: any): string {
    const headerIdentifier = parameters?.colDef?.headerName;
    const accessTranslation = parameters?.context.translate;

    if (parameters.context?.componentParent?.skipTrans) {
      if (!parameters?.colDef?.headerComponentParams?.withTrans) return headerIdentifier;
      return this.translateService.instant(`${accessTranslation}.${headerIdentifier || ''}`);
    } else {
      if (parameters?.colDef?.headerComponentParams?.skipTrans) return headerIdentifier;
      if (headerIdentifier) return this.translateService.instant(`${accessTranslation}.${headerIdentifier || ''}`);
      return '';
    }
  }

  /** Sahred place for using the attendance columns in M4. Employee Work Management */
  attendanceColumns(attendanceTypes, week: boolean = true, annual: boolean = false) {
    let columnDefs: ColDef[] = [];
    columnDefs = [
      {
        headerName: 'employee-name',
        cellRenderer: UserNameCell,
      },
      {
        headerName: 'department',
        field: week ? 'department.name' : 'department',
      },
      {
        headerName: 'holidays',
        field: week ? 'week.holiday_count' : 'holiday_count',
      },
      {
        headerName: 'working-days',
        field: week ? 'week.working_count' : 'working_count',
      },
    ];
    if (annual) columnDefs = columnDefs.splice(0, 1);
    attendanceTypes.forEach(attendance => {
      columnDefs.push({
        headerName: attendance.name,
        field: `attendance_types.${attendance.id}`,
        headerComponentParams: {
          skipTrans: true,
        },
        cellRenderer: params => {
          return `<div>${params.value >= 0 ? params.value : '0'}</div>`;
        },
      });
    });
    columnDefs.push(
      ...([
        {
          headerName: 'business-trip-near',
          field: week ? 'week.near_prefecture_trip_count' : 'near_prefecture_trip_count',
        },
        {
          headerName: 'business-trip-same',
          field: week ? 'week.same_prefecture_trip_count' : 'same_prefecture_trip_count',
        },
        {
          headerName: 'business-trip-far',
          field: week ? 'week.far_prefecture_trip_count' : 'far_prefecture_trip_count',
        },
        {
          headerName: 'night-shift',
          field: week ? 'week.night_shift_allowance' : 'night_shift_allowance',
        },
        {
          headerName: 'come-directly',
          field: week ? 'week.come_directly_count' : 'come_directly_count',
        },
        {
          headerName: 'leave-directly',
          field: week ? 'week.leave_directly_count' : 'leave_directly_count',
        },
        {
          headerName: 'meetings-count',
          field: week ? 'week.private_meetings' : 'private_meetings',
        },
        {
          headerName: 'special-work-count',
          field: week ? 'week.special_tasks' : 'special_tasks',
        },
        {
          headerName: 'total-break-time',
          field: week ? 'week.total_break' : 'total_break_sum',
        },
        {
          headerName: 'total-attendance-hours',
          field: 'total_attendance_sum',
        },
        {
          headerName: 'total-regular-hours',
          field: 'total_regular_sum',
        },
        {
          headerName: 'total-working-time',
          field: week ? 'week.total_working' : 'total_working_sum',
        },
        {
          headerName: 'late-come',
          field: week ? 'week.late_come' : 'late_come',
        },
        {
          headerName: 'early-leave',
          field: week ? 'week.early_leave' : 'early_leave',
        },
        {
          headerName: 'no-entry-hours',
          field: 'no_entries_sum',
        },
        {
          headerName: 'day-overtime',
          field: week ? 'week.day_over_time' : 'day_over_time',
        },
        {
          headerName: 'night-overtime',
          field: week ? 'week.night_over_time' : 'night_over_time',
        },
        {
          headerName: 'total-overtime',
          field: week ? 'week.total_over_time' : 'total_over_time',
          cellRenderer: OverPeriodMonthCell,
        },
      ] as ColDef[])
    );
    if (!week)
      columnDefs.push({
        headerName: 'status',
        field: 'status',
        cellRenderer: StatusMonthCell,
      });
    return columnDefs;
  }

  ngOnDestroy() {
    this.languageSub.unsubscribe();
  }
}
