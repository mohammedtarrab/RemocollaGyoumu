import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { M23ListsService } from '../../../services/m23-lists.service';
import { StarRateCell } from '../../../shared/cell-renderer/stars-rate-cell';
import { ProjectStatusCell } from '../../../shared/cell-renderer/project-status-cell';
import { ClosedProjectsListHeaderCell } from '../../../shared/cell-renderer/closed-projects-list-cell';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { CharterService } from '../../../services/charter.service';
import { ClosedProjectsListActionCell } from './projects-list-action-cell';
import { Router } from '@angular/router';
import { ColorCell } from 'src/app/shared/components/color-cell/color-cell.component';

@Component({
  template: '',
})
export class ClosedProjectsListGrid extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.closedProjectsList;
  noRowsTemplate: any;
  public listOfInputs = {
    project_name: { name: 'project-name', type: 'input', control: 'name' },
    // project_manager: { name: 'project-manager', type: 'input', control: 'employee_name' },
    project_manager: {
      name: 'project-manager',
      type: 'searchable-dropdown',
      control: 'projectManager',
      apiEndpoint: 'project-management/team-member/projects-managers',
      label: 'project-manager',
      placeholder: 'search-for-project-manager',
      filterOn: 'employee_name',
      showProperties: ['nameFamilyKanji', 'nameKanji'],
    },
    status: {
      name: 'status',
      type: 'enum',
      control: 'status',
      data: [
        { value: 3, key: 'canceled' },
        { value: 4, key: 'completed' },
      ],
      translate: true,
    },
    date: { name: 'date-range', type: 'date_picker_range', control: 'datePickerRange' },
  };

  private columnDefs: (ColDef | ColGroupDef)[] = [
    {
      field: 'color',
      cellRenderer: ColorCell,
      width: 50,
    },
    {
      field: 'name',
      headerName: 'project-name',
      tooltipField: 'name',
    },
    {
      field: 'hours',
      headerName: 'hours-spent',
    },
    {
      field: 'taskStatuses.completedTasks',
      headerName: 'completed-tasks',
    },
    {
      field: 'start',
      headerName: 'start-date',
      cellRenderer: DateTranslateCell,
    },
    {
      field: 'end',
      headerName: 'end-date',
      cellRenderer: DateTranslateCell,
    },
    {
      field: 'projectManager',
      headerName: 'project-manager',
      cellRenderer: params => {
        return params.value.nameFamilyKanji + ' ' + params.value.nameKanji;
      },
    },
    {
      field: 'status',
      headerName: 'status',
      cellRenderer: ProjectStatusCell,
    },
    {
      field: 'performanceProject.quality',
      headerName: 'quality',
      cellRenderer: StarRateCell,
    },
    {
      field: 'performanceProject.productivity',
      headerName: 'productivity',
      cellRenderer: StarRateCell,
    },
    {
      headerComponent: ClosedProjectsListHeaderCell,
      cellRenderer: ClosedProjectsListActionCell,
      field: 'action',
      pinned: 'right',
      width: 65,
    },
  ];

  constructor(
    public transChild: TranslateService,
    public m23ListsService: M23ListsService,
    public charterService: CharterService,
    private router: Router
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
        if (e.api.getFocusedCell()?.column.getColId() !== 'action') {
          this.router.navigateByUrl(
            `layout/${availableRoutes.projectManagement}/${availableRoutes.closedProjectsList}/${e.data.id}/charter`
          );
        }
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }
}
