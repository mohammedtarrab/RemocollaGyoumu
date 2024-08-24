import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { M23ListsService } from '../../../services/m23-lists.service';
import { StarRateCell } from '../../../shared/cell-renderer/stars-rate-cell';
import { ImageCell } from 'src/app/shared/components/image-cell/image-cell.component';
import { TeamMembersPerformanceListHeaderCell } from '../../../shared/cell-renderer/team-members-performance-list-cell';

@Component({
  template: '',
})
export class TeamMembersPerformanceListGrid extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.teamMembersPerformanceList;
  noRowsTemplate: any;
  public listOfInputs = {
    team_member: { name: 'team-member', type: 'input', control: 'name' },
    date: { name: 'date-range', type: 'date_picker_range', control: 'datePickerRange' },
  };
  private columnDefs: (ColDef | ColGroupDef)[] = [
    {
      field: 'image',
      cellRenderer: ImageCell,
      width: 50,
      flex: 0,
    },
    {
      field: 'teamMember',
      headerName: 'team-member',
      cellRenderer: params => {
        return params.data.nameFamilyKanji + ' ' + params.data.nameKanji;
      },
      tooltipValueGetter: params => {
        return params.data.nameFamilyKanji + ' ' + params.data.nameKanji;
      },
    },
    {
      field: 'totalWorkingHours',
      headerName: 'total-working-hours',
    },
    // {
    //   field: 'averageWorkingHours',
    //   headerName: 'average-working-hours',
    // },
    {
      field: 'inProgressTasksCount',
      headerName: 'in-progress-tasks',
    },
    {
      field: 'performanceEmployee.quality',
      headerName: 'quality',
      cellRenderer: StarRateCell,
    },
    {
      field: 'performanceEmployee.productivity',
      headerName: 'productivity',
      cellRenderer: StarRateCell,
    },
    {
      headerComponent: TeamMembersPerformanceListHeaderCell,
      pinned: 'right',
      width: 100,
    },
  ];
  constructor(
    public transChild: TranslateService,
    private router: Router,
    public m23ListsService: M23ListsService,
    public translate: TranslateService
  ) {
    super(transChild);
    this.noRowsTemplate;
    this.gridOptions = {
      rowSelection: 'single',
      ...this.defaultGridOptions,
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
        flex: 1,
      },
      // onRowClicked: e => {
      //   const memberId = e.data.id;
      //   this.router.navigateByUrl('layout/projects-management/dashboard/' + memberId + '/entries');
      // },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }
}
