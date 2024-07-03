import { Component, OnInit } from '@angular/core';
import { GridReadyEvent } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ProjectsListGrid } from './ag-grid/projects-list.grid';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { M23ListsService } from '../../services/m23-lists.service';
/** Component responsible for viewing the Company projects list with filters and add new project button*/

@Component({
  selector: 'projects-list',
  templateUrl: './projects-list.component.html',
  styleUrls: ['./projects-list.component.scss'],
})
export class ProjectsListComponent extends ProjectsListGrid implements OnInit {
  /** Set the filter attributes */
  public listOfInputs = {
    project_name: { name: 'project-name', type: 'input', control: 'name' },
    project_manager: { name: 'project-manager', type: 'input', control: 'projectManager' },
    status: {
      name: 'status',
      type: 'enum',
      control: 'status',
      data: [
        { value: 1, key: 'not-started-yet' },
        { value: 2, key: 'started' },
      ],
      translate: true,
    },
    date: { name: 'date-range', type: 'date_picker_range', control: 'datePickerRange' },
  };
  sales = [];

  override ngOnInit(): void {
    super.ngOnInit();
  }

  constructor(
    public override transChild: TranslateService,
    public override router: Router,
    public override route: ActivatedRoute,
    private listsService: M23ListsService
  ) {
    super(transChild, router, route);
  }

  gridReady(event: GridReadyEvent) {
    this.initAgGrid();
  }
  
  /** Fetch the Company projects list */
  initAgGrid() {
    this.listsService
      .getProjectsList(this.paginationConfig?.filter, this.paginationConfig?.current_page)
      .subscribe(res => {
        this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
        this.gridOptions.api.setRowData(res.data);
        this.sales = res.sales;
      });
  }

  /** Handle Pagination */
  updatePage(e) {
    this.catchPagination(e);
    this.initAgGrid();
  }
  /** Handle Filter */
  updateFilter(e) {
    this.catchFilterData(e?.formValue);
    this.initAgGrid();
  }
  /** Navigate to the add new project page */
  addProject() {
    this.router.navigate([availableRoutes.addProject], { relativeTo: this.route });
  }
}
