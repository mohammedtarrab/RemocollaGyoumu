import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, GridReadyEvent } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { DateTranslateCell } from 'src/app/shared/components/ag-grid/cellRenderer/date-translate-cell';
import { FoldersListService } from '../../../services/folders-list.service';
import { FolderListActionCell } from '../../../shared/cell-renderer/folders-list-action-cell';
import { FoldersListFolderCell } from '../../../shared/cell-renderer/folders-list-folder-cell';
import { FolderListHeaderCell } from '../../../shared/cell-renderer/folder-list-cell';
/**
 * Angular component responsible for managing the grid of folders list and set the configuration.
 */
@Component({
  selector: 'app-folder-list',
  template: '',
})
export class FoldersListGrid extends AgGridComponent implements OnInit {
  accessTranslation = availableRoutes.accountingMaterial + '.' + availableRoutes.foldersList;
  noRowsTemplate;
  listOfInputs = {
    number: { name: 'folder-number', type: 'input', control: 'number' },
    title: { name: 'folder-title', type: 'input', control: 'title' },
    client: { name: 'client-name', type: 'input', control: 'client' },
    folderStatus: {
      name: 'linkage',
      type: 'enum',
      control: 'status',
      data: [
        { value: 1, key: 'linked' },
        { value: 2, key: 'unlinked' },
      ],
    },
  };

  /**
   * Array defining the column definitions for the ag-Grid.
   */
  private columnDefs: ColDef[] = [
    {
      field: 'transaction',
      cellRenderer: FoldersListFolderCell,
      width: 70,
    },

    {
      field: 'number',
      headerName: 'folder-number',
    },
    {
      field: 'date',
      headerName: 'date',
      cellRenderer: DateTranslateCell,
    },
    {
      field: 'amount',
      headerName: 'amount-of-money',
    },
    {
      field: 'client',
      headerName: 'client-name',
    },
    {
      field: 'title',
      headerName: 'folder-title',
    },
    {
      field: 'notes',
      headerName: 'notes',
      flex: 1,
    },
    {
      headerComponent: FolderListHeaderCell,
      pinned: 'right',
      cellRenderer: FolderListActionCell,
      width: 100,
    },
  ];

  constructor(
    private transChild: TranslateService,
    private router: Router,
    private route: ActivatedRoute,
    private foldersListService: FoldersListService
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
        if (+e.api.getFocusedCell()?.column.getColId() != 0) {
          this.router.navigate(['view-folder', e.data.id], { relativeTo: this.route });
        }
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
    transChild.onLangChange.subscribe((lang: string) => {
      this.gridOptions?.api?.redrawRows();
    });
  }

  gridReady(event: GridReadyEvent) {
    this.initAgGrid();
  }
  /**
   * Event handler for updating the page in the paginated grid.
   * @param {*} e Event object containing information about the page update.
   */
  updatePage(e) {
    this.catchPagination(e);
    this.initAgGrid();
  }
  /**
   * Event handler for updating the filter in the grid.
   * @param {*} e Event object containing information about the filter update.
   */
  updateFilter(e) {
    this.catchFilterData(e?.formValue);
    this.initAgGrid();
  }

  initAgGrid() {
    this.foldersListService
      .getFolders(this.paginationConfig?.filter, this.paginationConfig?.current_page)
      .subscribe(res => {
        this.paginationConfig = { ...this.paginationConfig, last_page: res.meta.last_page };
        this.gridOptions.api.setRowData(res.data);
      });
  }
}
