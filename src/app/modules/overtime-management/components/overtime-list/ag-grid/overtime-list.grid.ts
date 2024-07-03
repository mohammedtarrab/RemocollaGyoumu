import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef, ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { TimeCellComponent } from 'src/app/shared/components/ag-grid/cellRenderer/float-to-time.component';
import { OvertimeListService } from '../../../services/overtime-list.service';
import { OvertimeActionsCell } from '../../../shared/cell-renderer/overtime-actions-cell';
import { OvertimeConfirmedCell } from '../../../shared/cell-renderer/overtime-confirmed-cell';
import { OvertimeHeaderCell } from '../../../shared/cell-renderer/overtime-header-cell';
import { OvertimeMenuHeaderCell } from '../../../shared/cell-renderer/overtime-menu-header-cell';
import { AmountCellComponent } from 'src/app/shared/components/amount-cell/amount-cell.component';
import { HourViewerComponent } from '../../../shared/cell-renderer/hour-viewer.component';

@Component({
  selector: 'm11-overtime-grid',
  template: '',
})
export class OvertimeGridComponent extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.overtimeManagement + '.' + availableRoutes.overtimeList;
  noRowsTemplate: any;
  public listOfInputs = {
    employee_name: { name: 'employee-name', type: 'input', control: 'employee_name' },
    employee_number: {
      name: 'employee-number',
      control: 'employee_number',
      type: 'input',
    },
    status: {
      name: 'status',
      control: 'status',
      type: 'enum',
      multiple: true,
      translate: true,
      data: [
        { value: 1, key: 'new' },
        { value: 2, key: 'unconfirmed' },
        { value: 3, key: 'confirmed' },
      ],
    },
    department_id: {
      name: 'department',
      control: 'department_id',
      type: 'selector',
      multiple: true,
      withId: true,
      callApiFunction: () => this.getDepartments(),
    },
    job_title_id: {
      name: 'job-title',
      control: 'job_title_id',
      type: 'selector',
      multiple: true,
      withId: true,
      callApiFunction: () => this.getJobTitles(),
    },
  };
  private columnDefs: (ColDef | ColGroupDef)[] = [
    {
      headerName: 'employee-details',
      headerGroupComponent: OvertimeHeaderCell,
      children: [
        {
          field: 'employee.employeeNumber',
          headerName: 'employee-number',
        },
        {
          field: 'name',
          headerName: 'employee-name',
          cellRenderer: params => {
            return `<span>${params.data.employee.nameFamilyKanji + ' ' + params.data.employee.nameKanji}</span>`;
          },
        },
        {
          headerName: 'status',
          field: 'status',
          cellRenderer: OvertimeConfirmedCell,
        },
        {
          field: 'department.name',
          headerName: 'department',
        },
        {
          field: 'jobTitle.name',
          headerName: 'job-title',
        },
        {
          field: 'report.actualOvertime.baseHourlyWage',
          headerName: 'base-hourly-wage',
          cellRenderer: AmountCellComponent,
        },
        {
          field: 'report.actualOvertime.specialOvertime',
          headerName: 'special-overtime',
          cellRenderer: HourViewerComponent,
        },
      ],
    },
    {
      headerName: 'actual-overtime-hours',
      headerGroupComponent: OvertimeHeaderCell,
      children: [
        {
          field: 'report.actualOvertime.totalOvertimeHours',
          headerName: 'total-overtime-hours',
          cellRenderer: TimeCellComponent,
        },
        {
          field: 'report.actualOvertime.specialOvertimeAllowance',
          headerName: 'special-overtime-allowance',
          cellRenderer: AmountCellComponent,
        },
        {
          field: 'report.actualOvertime.extraOvertimeAllowance',
          headerName: 'extra-overtime-allowance',
          cellRenderer: AmountCellComponent,
        },
      ],
    },
    {
      headerName: 'absence',
      headerGroupComponent: OvertimeHeaderCell,
      children: [
        {
          field: 'report.absence.absenceDays',
          headerName: 'number-of-days',
        },
        {
          field: 'report.absence.attendanceAllowanceDeduction',
          headerName: 'attendance-allowance-deduction',
          cellRenderer: AmountCellComponent,
        },
        {
          field: 'report.absence.notWorkingDeduction',
          headerName: 'not-working-deduction',
          cellRenderer: AmountCellComponent,
        },
        {
          field: 'report.absence.totalAbsenceDeduction',
          headerName: 'total-absence-deduction',
          cellRenderer: AmountCellComponent,
        },
      ],
    },
    {
      headerName: 'late-come',
      headerGroupComponent: OvertimeHeaderCell,
      children: [
        {
          field: 'report.lateCome.lateComeTimes',
          headerName: 'number-of-times',
        },
        {
          field: 'report.lateCome.warningDeduction',
          headerName: 'warning-deduction',
          cellRenderer: AmountCellComponent,
        },
        {
          headerName: 'period',
          field: 'report.lateCome.period',
        },
        {
          field: 'report.lateCome.lateNotWorkingDeduction',
          headerName: 'not-working-time-deduction',
          cellRenderer: AmountCellComponent,
        },
        {
          field: 'report.lateCome.lateComeTotalDeduction',
          headerName: 'total-deduction',
          cellRenderer: AmountCellComponent,
        },
      ],
    },
    {
      headerName: 'early-leave',
      headerGroupComponent: OvertimeHeaderCell,
      children: [
        {
          field: 'report.earlyLeave.earlyLeaveTimes',
          headerName: 'number-of-times',
        },
        {
          field: 'report.earlyLeave.warningDeduction',
          headerName: 'warning-deduction',
          cellRenderer: AmountCellComponent,
        },
        {
          headerName: 'period',
          field: 'report.earlyLeave.period',
        },
        {
          field: 'report.earlyLeave.leaveNotWorkingDeduction',
          headerName: 'not-working-time-deduction',
          cellRenderer: AmountCellComponent,
        },
        {
          field: 'report.earlyLeave.earlyLeaveTotalDeduction',
          headerName: 'total-deduction',
          cellRenderer: AmountCellComponent,
        },
      ],
    },
    {
      headerGroupComponent: OvertimeHeaderCell,
      headerName: 'totals',
      children: [
        {
          field: 'report.totalDeductions',
          headerName: 'total-work-deduction',
          width: 320,
          cellRenderer: AmountCellComponent,
        },
      ],
    },
    {
      headerComponent: OvertimeMenuHeaderCell,
      cellRenderer: OvertimeActionsCell,
      pinned: 'right',
      field: 'action',
      width: 100,
      suppressMenu: true,
    },
  ];
  constructor(
    public transChild: TranslateService,
    private router: Router,
    private route: ActivatedRoute,
    public overtimeListService: OvertimeListService
  ) {
    super(transChild);
    this.noRowsTemplate;
    this.gridOptions = {
      rowSelection: 'single',
      ...this.defaultGridOptions,
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      onRowClicked: e => {
        if (
          e.api.getFocusedCell()?.column.getColId() !== '5' &&
          e.api.getFocusedCell()?.column.getColId() !== 'action'
        ) {
          // The following code checks whether the overtime is new. If it is, the user is redirected to the fill-in page, and if it's not, the user is redirected to the view page
          if (e.data.isNew) {
            this.router.navigate([availableRoutes.viewOvertime, e.data.id, availableRoutes.fillInOvertime], {
              relativeTo: this.route,
            });
          } else {
            this.router.navigate([availableRoutes.viewOvertime, e.data.id], {
              relativeTo: this.route,
            });
          }
        }
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }
}
