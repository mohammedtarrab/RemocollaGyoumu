import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { M23ListsService } from '../../../services/m23-lists.service';
import { ProjectStatusCell } from '../../../shared/cell-renderer/project-status-cell';
import { Router } from '@angular/router';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { ColorCell } from 'src/app/shared/components/color-cell/color-cell.component';
import { CustomerClosedProjectsListHeaderCell } from '../../../shared/cell-renderer/customer-closed-projects-list-cell';
import { ClosedCustomerProjectsListActionCell } from './renderers/closed-customer-projects-list-actions';
import { NumberCellComponent } from 'src/app/shared/components/ag-grid/cellRenderer/number-cell.component';
/**
 * Component for view `Closed Customer Projects List`
 */
@Component({
  template: '',
})
export class ClosedCustomerProjectsListGrid extends AgGridComponent implements OnInit {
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
    sale_name: { name: 'sale-name', type: 'input', control: 'saleName' },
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
      field: 'project.color',
      cellRenderer: ColorCell,
      width: 50,
    },
    {
      flex: 1,
      headerName: 'project-name',
      field: 'name',
      cellRenderer: params => {
        return `${params.value ? params.value : ''}`;
      },
      tooltipField: 'name',
    },
    {
      flex: 1,
      headerName: 'sale-name',
      field: 'saleName',
      cellRenderer: params => {
        return `${params.value ? params.value : ''}`;
      },
      tooltipField: 'saleName',
    },
    {
      flex: 1,
      headerName: 'start-date',
      field: 'project.start',
      cellRenderer: DateTranslateCell,
    },
    {
      flex: 1,
      headerName: 'end-date',
      field: 'project.end',
      cellRenderer: DateTranslateCell,
    },
    {
      flex: 1,
      headerName: 'project-manager',
      field: 'project.projectManager',
      cellRenderer: params => {
        const projectManager = params.value;
        return `${projectManager ? projectManager.nameFamilyKanji + ' ' + projectManager.nameKanji : ''}`;
      },
      tooltipValueGetter: params => {
        const projectManager = params.value;
        return `${projectManager ? projectManager.nameFamilyKanji + ' ' + projectManager.nameKanji : ''}`;
      },
    },
    {
      field: 'project.status',
      headerName: 'status',
      cellRenderer: ProjectStatusCell,
      flex: 1,
    },
    {
      field: 'action',
      headerComponent: CustomerClosedProjectsListHeaderCell,
      cellRenderer: ClosedCustomerProjectsListActionCell,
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
            `${availableRoutes.layout}/${availableRoutes.projectManagement}/${availableRoutes.closedCustomerProjectsList}/${e.data.project.id}`
          );
        }
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }
}
