import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { StarRateCell } from '../../../shared/cell-renderer/stars-rate-cell';
import { ProjectsListActionCell } from './renderers/projects-list-action-cell';
import { ProjectsListHeaderCell } from './renderers/projects-list-header-cell';
import { ProjectStatusCell } from '../../../shared/cell-renderer/project-status-cell';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { ColorCell } from 'src/app/shared/components/color-cell/color-cell.component';

@Component({
  template: '',
  styles: [``],
})
export class ProjectsListGrid extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsList;
  noRowsTemplate: any;
  rowData = [];
  canDeleteProject = false;
  canChangeProjectStatus = false;
  private columnDefs: (ColDef | ColGroupDef)[] = [
    {
      field: 'color',
      cellRenderer: ColorCell,
      width: 50,
    },
    {
      headerName: 'project-name',
      field: 'name',
      tooltipField: 'name',
    },
    {
      headerName: 'hours-spent',
      field: 'hoursSpent',
    },
    {
      headerName: 'completed-tasks',
      field: 'taskStatuses',
      cellRenderer: params => {
        const completedTasks = params.value.completedTasks;
        const tasksCount = params.data.tasks_count;
        return `<div style="padding-left: 30px;">${completedTasks}/${tasksCount}</div>`;
      },
      // valueGetter: (params) => {
      //   const completedTasks = params.data.taskStatuses.completedTasks;
      //   const tasksCount = params.data.taskStatuses.tasks_count;
      //   return `${completedTasks}/${tasksCount}`;
      // },
    },
    {
      headerName: 'start-date',
      field: 'start',
      cellRenderer: DateTranslateCell,
    },
    {
      headerName: 'end-date',
      field: 'end',
      cellRenderer: DateTranslateCell,
    },
    {
      headerName: 'project-manager',
      field: 'projectManager',
      // hide: true,
      cellRenderer: params => {
        const projectManager = params.value;
        return `${projectManager?.nameFamilyKanji + ' ' + projectManager?.nameKanji}`;
      },
    },
    {
      field: 'status',
      headerName: 'status',
      cellRenderer: ProjectStatusCell,
    },
    {
      headerName: 'quality',
      field: 'performanceProject.quality',
      cellRenderer: StarRateCell,
    },
    {
      headerName: 'productivity',
      field: 'performanceProject.productivity',
      cellRenderer: StarRateCell,
    },
    {
      field: 'action',
      cellRenderer: ProjectsListActionCell,
      headerComponent: ProjectsListHeaderCell,
      width: 60,
      pinned: 'right',
    },
  ];
  constructor(
    public transChild: TranslateService,
    public router: Router,
    public route: ActivatedRoute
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
            `layout/${availableRoutes.projectManagement}/${availableRoutes.projectsList}/${e.data.id}/charter`
          );
        }
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }

  setRowData(data: any[]) {
    if (data[0].projectManager[0]) this.gridOptions.columnApi.setColumnVisible('name', true);
    this.gridOptions.api?.setRowData(data);
  }
}
