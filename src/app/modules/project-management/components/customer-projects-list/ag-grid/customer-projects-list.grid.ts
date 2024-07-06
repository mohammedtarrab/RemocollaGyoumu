import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { ProjectStatusCell } from '../../../shared/cell-renderer/project-status-cell';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { ColorCell } from 'src/app/shared/components/color-cell/color-cell.component';
import { CustomerProjectsListHeaderCell } from './renderers/customer-projects-list-header-cell';
import { CustomerProjectsListActionCell } from './renderers/customer-projects-list-action-cell';
import { NumberCellComponent } from 'src/app/shared/components/ag-grid/cellRenderer/number-cell.component';
/** Component responsible for handle Customer project list ag-grid table data  */
@Component({
  template: '',
})
export class CustomerProjectsListGrid extends AgGridComponent implements OnInit {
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
      headerComponent: CustomerProjectsListHeaderCell,
      cellRenderer: CustomerProjectsListActionCell,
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
          /** When click on table row then you will be direct to `Add Customer Project` page */
          if (!e.data.project) {
            this.router.navigate(['add-project/' + e.data.id], {
              state: { customerProjectName: e.data.name },
              relativeTo: this.route,
            });
          } else {
            /** Go to Customer Project Charter page */
            this.router.navigate([e.data.project.id], { relativeTo: this.route });
          }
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
