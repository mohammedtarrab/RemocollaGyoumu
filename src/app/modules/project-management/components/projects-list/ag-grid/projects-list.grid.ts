import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { projectsListActionCell } from './renderers/projects-list-action-cell';
import { projectsListHeaderCell } from './renderers/projects-list-header-cell';
import { ProjectStatusCell } from '../../../shared/cell-renderer/project-status-cell';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { ColorCell } from 'src/app/shared/components/color-cell/color-cell.component';
import { NumberCellComponent } from 'src/app/shared/components/ag-grid/cellRenderer/number-cell.component';
/** Component responsible for handle Company project list ag-grid table data  */

@Component({
  template: '',
})
export class ProjectsListGrid extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsList;
  noRowsTemplate: any;
  rowData = [];
  private columnDefs: (ColDef | ColGroupDef)[] = [
    {
      headerName: 'number',
      field: 'number',
      flex: 0.5,
      tooltipField: 'number',
      cellRenderer: NumberCellComponent,
    },
    {
      headerName: 'id',
      field: 'id',
      flex: 0.5,
      tooltipField: 'number',
    },
    {
      field: 'color',
      cellRenderer: ColorCell,
      width: 50,
    },
    {
      flex: 1,
      field: 'name',
      headerName: 'project-name',
      tooltipField: 'name',
    },
    {
      flex: 1,
      field: 'start',
      headerName: 'start-date',
      cellRenderer: DateTranslateCell,
    },
    {
      flex: 1,
      field: 'end',
      headerName: 'end-date',
      cellRenderer: DateTranslateCell,
    },
    {
      flex: 1,
      field: 'projectManager',
      headerName: 'project-manager',
      cellRenderer: params => {
        const projectManager = params?.value;
        return `${projectManager ? projectManager?.nameFamilyKanji + ' ' + projectManager?.nameKanji : ''}`;
      },
      tooltipValueGetter: params => {
        const projectManager = params.value;
        return `${projectManager ? projectManager.nameFamilyKanji + ' ' + projectManager.nameKanji : ''}`;
      },
    },
    {
      field: 'status',
      headerName: 'status',
      cellRenderer: ProjectStatusCell,
      flex: 1,
    },
    {
      field: 'action',
      headerComponent: projectsListHeaderCell,
      cellRenderer: projectsListActionCell,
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
      /** When click on table row then you will be direct to `Add Customer Project` page */
      onRowClicked: e => {
        if (e.api.getFocusedCell()?.column.getColId() !== 'action') {
          /** Go to Customer Project Charter page */
          this.router.navigate([e.data.id], { relativeTo: this.route });
        }
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }

  /** Fills table rows data */
  setRowData(data: any[]) {
    this.gridOptions.api?.setRowData(data);
  }
}
