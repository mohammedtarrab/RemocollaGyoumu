import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { GridList } from 'src/app/shared/interfaces/query.interface';
import { DynamicTable } from '../../interfaces/dynamic-table.interface';
import { DynamicModuleBuilderService } from '../../services/dynamic-module-builder.service';
import { TablesGridComponent } from './ag-grid/tables-list.grid';

@Component({
  selector: 'm39-tables-list',
  templateUrl: './tables-list.component.html',
  styleUrls: ['./tables-list.component.scss'],
})
export class TablesListComponent extends TablesGridComponent implements OnInit, GridList {
  currentDate;
  initialDate;
  // salaryReport: SalaryReport[];
  constructor(
    public translate: TranslateService,
    private dynamicService: DynamicModuleBuilderService,
    private routeChild: ActivatedRoute,
    private routerChild: Router
  ) {
    super(translate, routeChild, routerChild);
  }

  OnReady(e) {
    // this.getTables();
    let data: DynamicTable[] = [{ created_at: '2022-02-25', description: '', label: 'Customer', name: 'customer' }];
    this.setRowData(data);
  }
  getTables() {
    this.dynamicService.getTables().subscribe({
      next: res => {
        this.setRowData(res.data);
      },
      error: () => {
        this.setRowData([]);
      },
    });
  }

  updateDate(e) {
    this.catchDateParams(e);
    this.getTables();
  }
  updatePage(e) {
    this.catchPagination(e);
    this.getTables();
  }
  updateFilter(event) {
    this.catchFilterData(event?.formValue);
    this.getTables();
  }
}
