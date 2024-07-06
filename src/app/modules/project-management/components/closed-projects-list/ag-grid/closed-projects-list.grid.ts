import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { M23ListsService } from '../../../services/m23-lists.service';
import { ProjectStatusCell } from '../../../shared/cell-renderer/project-status-cell';
import { ClosedProjectsListHeaderCell } from '../../../shared/cell-renderer/closed-projects-list-cell';
import { ClosedProjectsListActionCell } from './renderers/closed-projects-list-actions';
import { Router } from '@angular/router';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { ColorCell } from 'src/app/shared/components/color-cell/color-cell.component';
import { NumberCellComponent } from 'src/app/shared/components/ag-grid/cellRenderer/number-cell.component';
/**
 * Component for view `Closed Company Projects List`
 */
@Component({
  template: '',
})
export class ClosedProjectsListGrid extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.closedProjectsList;
  noRowsTemplate: any;
  public listOfInputs = {
    project_name: { name: 'project-name', type: 'input', control: 'name' },
    project_manager: { name: 'project-manager', type: 'input', control: 'projectManager' },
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
        return params.value.nameFamilyKanji + ' ' + params.value.nameKanji;
      },
      tooltipValueGetter: params => {
        return params.value.nameFamilyKanji + ' ' + params.value.nameKanji;
      },
    },
    {
      flex: 1,
      field: 'status',
      headerName: 'status',
      cellRenderer: ProjectStatusCell,
    },
    {
      field: 'action',
      cellRenderer: ClosedProjectsListActionCell,
      headerComponent: ClosedProjectsListHeaderCell,
      width: 60,
      pinned: 'right',
    },
  ];
  constructor(
    public transChild: TranslateService,
    public m23ListsService: M23ListsService,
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
      // To open closed projects details when click on row.
      onRowClicked: e => {
        if (e.api.getFocusedCell()?.column.getColId() !== 'action') {
          this.router.navigateByUrl(
            `${availableRoutes.layout}/${availableRoutes.projectManagement}/${availableRoutes.closedProjectsList}/${e.data.id}`
          );
        }
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }
}
