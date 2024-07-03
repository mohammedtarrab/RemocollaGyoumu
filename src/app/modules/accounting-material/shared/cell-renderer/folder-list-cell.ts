import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { FoldersListService } from '../../services/folders-list.service';
import { WindowService } from 'src/app/shared/services/window.service';
/** Cell for viewing Header more actions like export Export Folder List */
@Component({
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportFolderList()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-folders-list' | translate }}</span>
        </button>
      </mat-menu>
    </div>
  `,
  styles: [
    `
      :host {
        display: flex;
        align-items: center;
      }
      .header-excel {
        width: 100% !important;
        display: flex !important;
        align-items: center !important;
        justify-content: flex-end !important;
      }
      .sort-icon {
        height: 10px !important;
        line-height: 10px !important;
      }
      .header-cell {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;
      }
    `,
  ],
})
export class FolderListHeaderCell implements IHeaderAngularComp {
  public componentParent;
  public rowData = [];
  public accessTranslation = availableRoutes.accountingMaterial + '.' + availableRoutes.foldersList;
  public params;
  public cell?: ICellRendererParams;

  constructor(
    private translate: TranslateService,
    private foldersListService: FoldersListService
  ) {}

  agInit(params: IHeaderParams<any>): void {
    this.params = params;
    this.componentParent = this.params.context.componentParent;
  }

  refresh(params: IHeaderParams) {
    return false;
  }

  exportFolderList() {
    this.foldersListService.exportFoldersListExcel().subscribe({
      next: res => {
        const fileName: string = this.translate.instant(this.accessTranslation + '.title');
        WindowService.exportExcelFile(res, fileName);
      },
    });
  }
}
