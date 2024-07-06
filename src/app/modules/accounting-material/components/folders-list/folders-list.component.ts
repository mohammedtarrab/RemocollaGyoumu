import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { FoldersListService } from '../../services/folders-list.service';
import { CreateFolderDialogComponent } from '../../shared/dialogs/create-folder-dialog/create-folder-dialog.component';
import { FoldersListGrid } from './ag-grid/folders-list.grid';

@Component({
  selector: 'app-folder-list',
  templateUrl: './folders-list.component.html',
  styleUrls: ['./folders-list.component.scss'],
})
/**
 * this component is responsible for showing table details
 */
export class FoldersListComponent extends FoldersListGrid implements OnInit {
  constructor(
    private folderListSer: FoldersListService,
    private dialog: DialogService,
    translate: TranslateService,
    CRouter: Router,
    CRoute: ActivatedRoute
  ) {
    super(translate, CRouter, CRoute, folderListSer);
  }
  /**
   * this method is responsible for adding folder to the list by opening "create folder" dialog
   */
  addFolder() {
    this.dialog
      .openDialog(CreateFolderDialogComponent, {
        size: 'l',
        data: {
          editMode: false,
        },
      })
      .subscribe(data => {
        if (data) {
          this.folderListSer.addFolder(data).subscribe(res => {
            this.gridOptions.api.applyTransaction({ add: [res.data], addIndex: 0 });
          });
        }
      });
  }
}
