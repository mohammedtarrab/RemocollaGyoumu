import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ViewMaterialFolderService } from '../../services/view-material-folder.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { WindowService } from 'src/app/shared/services/window.service';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';

@Component({
  selector: 'app-view-material-folder',
  templateUrl: './view-material-folder.component.html',
  styleUrls: ['./view-material-folder.component.scss'],
})
/**
 * this component is responsible for showing material folder data
 */
export class ViewMaterialFolderComponent implements OnInit {
  private id = +this.route.snapshot.paramMap.get('id');
  rowData;
  data;
  sortLayout = 'list';
  accessTranslation = availableRoutes.accountingMaterial + '.' + availableRoutes.foldersList;
  constructor(
    public location: Location,
    private route: ActivatedRoute,
    public translate: TranslateService,
    private viewMaterialFolderService: ViewMaterialFolderService,
    private dialog: DialogService,
    private windowService: WindowService,
    private notify: notifierService
  ) {}
  ngOnInit(): void {
    this.viewMaterialFolderService.viewFolder(this.id).subscribe(res => {
      this.data = res?.data;
      this.rowData = res?.data?.transaction;
    });
  }
  /**
   * this method is responsible for changing the layout style
   */
  changeSortLayout() {
    this.sortLayout = this.sortLayout == 'list' ? 'grid' : 'list';
  }
  /**
   * this method is responsible for uploading the files
   * @param e - input event
   */
  addFile(e) {
    if (e.target.files) {
      const file = e.target.files;
      const size = file[0].size / 1000000;
      const length = file[0].name.length;
      if (length > 191) {
        this.notify.showNotification(
          this.translate.instant('input-validation.the-uploaded-file-title-must-be-less-than-or-equal-to-length', {
            length: '191',
          })
        );
        return;
      }
      if (size > 10) {
        this.notify.showNotification(
          this.translate.instant('input-validation.the-file-must-be-less-than-or-equal-to-size', { size: '10' })
        );
        return;
      }
      const formData = new FormData();
      formData.append('file', file[0]);
      this.viewMaterialFolderService.addFile(this.id, formData).subscribe(({ data }) => {
        this.data.files.push(data);
      });
    }
  }
  
  deleteFile({ fileName, id }) {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '25rem',
        height: '15.625rem',
        data: {
          title: 'file',
          nameToDelete: fileName,
          msg: 'delete-msg',
        },
      })
      .subscribe(res => {
        if (res) {
          this.viewMaterialFolderService.deleteFile(this.id, id).subscribe(res => {
            this.data.files = this.data.files.filter(item => item.id != id);
          });
        }
      });
  }

  downloadFile({ id, fileName }) {
    this.windowService.download(id, fileName);
  }
}
