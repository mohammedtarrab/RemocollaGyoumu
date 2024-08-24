import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { UserNameCell } from 'src/app/shared/components/ag-grid/cellRenderer/user-name.component';
import { DeleteActionCell } from './cell-renderers/delete-action-cell';
import { CharterService } from 'src/app/modules/project-management/services/charter.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { StatusCell } from './cell-renderers/status-cell';
import { StarRateCell } from 'src/app/modules/project-management/shared/cell-renderer/stars-rate-cell';
import { ShieldCell } from './cell-renderers/shiled-cell';

@Component({
  template: '',
})
export class TeamMembersGrid extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;
  noRowsTemplate: any;
  listOfInputs = {};

  private columnDefs: (ColDef | ColGroupDef)[] = [
    { cellRenderer: UserNameCell, field: 'teamMember', headerName: 'team-member', flex: 1 },
    {
      headerName: 'spent-hours',
      field: 'spentHours',
      flex: 1,
    },
    {
      headerName: 'quality',
      field: 'qualityForEachProject',
      flex: 1,
      cellRenderer: StarRateCell,
    },
    {
      headerName: 'productivity',
      field: 'productivityForEachProject',
      flex: 1,
      cellRenderer: StarRateCell,
    },
    {
      headerName: 'status',
      field: 'status',
      flex: 1,
      cellRenderer: StatusCell,
    },
    {
      field: 'action',
      cellRenderer: DeleteActionCell,
      width: 60,
      pinned: 'right',
    },
    {
      field: 'action',
      cellRenderer: ShieldCell,
      width: 100,
    },
  ];

  constructor(
    public transChild: TranslateService,
    public route: ActivatedRoute,
    public charterService: CharterService,
    public dialog: DialogService,
    public router: Router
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
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }

  setRowData(data: any[]) {
    this.gridOptions.api?.setRowData(data);
  }
}
