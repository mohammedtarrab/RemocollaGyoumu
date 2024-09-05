import { Component, OnInit } from '@angular/core';
import { GridReadyEvent } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ProjectsListGrid } from './ag-grid/projects-list.grid';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { M23ListsService } from '../../services/m23-lists.service';
import { CharterService } from '../../services/charter.service';
@Component({
  selector: 'projects-list',
  templateUrl: './projects-list.component.html',
  styleUrls: ['./projects-list.component.scss'],
})
export class ProjectsListComponent extends ProjectsListGrid implements OnInit {
  public listOfInputs = {
    project_name: { name: 'project-name', type: 'input', control: 'name' },
    nameEmployee: {
      name: 'project-manager',
      type: 'searchable-dropdown',
      control: 'projectManager',
      apiEndpoint: 'project-management/team-member/projects-managers',
      label: 'project-manager',
      placeholder: 'search-for-project-manager',
      filterOn: 'employee_name',
      showProperties: ['nameFamilyKanji', 'nameKanji'],
    },
    // project_manager: { name: 'project-manager', type: 'input', control: 'projectManager' },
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
  canAddProject = false;
  override ngOnInit(): void {
    super.ngOnInit();
  }

  constructor(
    public override transChild: TranslateService,
    public override router: Router,
    public override route: ActivatedRoute,
    public charterService: CharterService,
    private listsService: M23ListsService
  ) {
    super(transChild, router, route);
  }

  gridReady(event: GridReadyEvent) {
    this.initAgGrid();
  }

  initAgGrid() {
    this.listsService
      .getProjectsList(this.paginationConfig?.filter, this.paginationConfig?.current_page)
      .subscribe(res => {
        this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
        this.gridOptions.api.setRowData(res.data);
        this.canAddProject = res.canAddProject;
        this.canDeleteProject = res.canDeleteProject;
        this.canChangeProjectStatus = res.canChangeProjectStatus;
        this.charterService.canDeleteProject = res.canDeleteProject;
        this.charterService.canChangeProjectStatus = res.canChangeProjectStatus;
      });
  }

  updatePage(e) {
    this.catchPagination(e);
    this.initAgGrid();
  }

  updateFilter(e) {
    this.catchFilterData(e?.formValue);
    this.initAgGrid();
  }

  addProject() {
    if (!this.canAddProject) return;
    this.router.navigate([availableRoutes.addProject], { relativeTo: this.route });
  }
}
