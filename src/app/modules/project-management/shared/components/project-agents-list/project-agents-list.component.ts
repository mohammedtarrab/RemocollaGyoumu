import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ColDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { CharterService } from '../../../services/charter.service';
import { NameJapanCellComponent } from 'src/app/shared/components/ag-grid/cellRenderer/name-japan-cell.component';
import { NumberCellComponent } from 'src/app/shared/components/ag-grid/cellRenderer/number-cell.component';

/** Responsible for view Agents list in the customer project charter details */
@Component({
  selector: 'app-project-agents-rows-list',
  template: `
    <div class="title">
      {{ accessTranslation + '.agents-list' | translate }}
    </div>
    <ag-grid-angular
      class="ag-theme-balham list-grid closed-projects-list"
      [gridOptions]="gridOptions"
      [overlayNoRowsTemplate]="noRowsTemplate"
      [headerHeight]="60"
      [suppressPaginationPanel]="true"
      [rowHeight]="50"
      style="height: 500px">
    </ag-grid-angular>
  `,
  styles: [
    `
      :host {
        background: white;
        width: 100%;
        display: block;
        padding: 1rem 0;
        margin: 1rem 0;
        .title {
          font-weight: 600;
          font-size: 18px;
          color: var(--accentColor);
          margin-left: 1rem;
        }
      }
    `,
  ],
})
export class ProjectAgentsListComponent extends AgGridComponent implements OnChanges {
  @Input('agentsRows') agentsRows = [];
  private columnDefs: ColDef[];
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsList;
  noRowsTemplate: any;
  constructor(
    public transChild: TranslateService,
    public charterService: CharterService
  ) {
    super(transChild);
    this.columnDefs = [
      {
        headerName: 'number',
        field: 'number',
        flex: 0.75,
        tooltipField: 'number',
        cellRenderer: NumberCellComponent,
      },
      {
        headerName: 'id',
        field: 'id',
        flex: 0.75,
        tooltipField: 'id',
      },
      {
        headerName: 'name',
        field: 'name',
        flex: 1,
        cellRenderer: NameJapanCellComponent,
      },
      {
        headerName: 'role',
        field: 'role',
        flex: 1,
        tooltipField: 'role',
      },
      {
        headerName: 'phone-number',
        field: 'phoneNumber',
        flex: 1,
        tooltipField: 'phoneNumber',
      },

      {
        field: 'email',
        headerName: 'email',
        flex: 1,
        tooltipField: 'email',
      },
      {
        field: 'comment',
        headerName: 'comments',
        flex: 2,
        tooltipField: 'comment',
      },
    ];
    this.gridOptions = {
      ...this.defaultGridOptions,
      pagination: false,
      paginationPageSize: null,
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }

  /** Watch the agentsRows Input to keep agents list rows updated */
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['agentsRows'].currentValue) {
      this.gridOptions.api.setRowData(changes['agentsRows'].currentValue);
    }
  }
}
