import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UsersManagementService } from 'src/app/modules/users-management/users-management.service';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
/**
 * A confirmation dialog to delete user.
 */
@Component({
  selector: 'app-delete-user',
  templateUrl: './delete-dialog.component.html',
  styleUrls: ['./delete-dialog.component.scss'],
})
export class DeleteDialogComponent implements OnInit {
  public accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.usersList;
  public groupAccessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.groupList;
  user: any = this.data.data;
  userName = this.user.nameFamilyKanji + ' ' + this.user.nameKanji;
  currentLang: string = this.translate.currentLang;

  constructor(
    private usersManagementService: UsersManagementService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<DeleteDialogComponent>,
    private notify: notifierService,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.translate.onLangChange.subscribe((value: LangChangeEvent) => {
      this.currentLang = value.lang as string;
    });
  }
  /**
   * This function for deleting user/group depending on the name that comes from (data) varibale.
   */
  deleteUser() {
    const _self = this;
    if (this.data.name === 'users-list') {
      this.usersManagementService.deleteUser(this.user.id).subscribe({
        next: res => {
          this.dialogRef.close('delete');
          this.notify.showNotification(res.message, 'success');
        },
        error(err) {
          if (err.status === 422) {
            _self.dialogRef.close();
            _self.notify.showNotification(err.error.message);
          }
        },
      });
    } else {
      this.usersManagementService.deleteGroup(this.user.id).subscribe({
        next: res => {
          this.dialogRef.close('delete');
          this.notify.showNotification(res.message, 'success');
        },
        error(err) {
          if (err.status === 422) {
            _self.dialogRef.close();
            _self.notify.showNotification(err.error.message);
          }
        },
      });
    }
  }

  cancel() {
    this.dialogRef.close();
  }
}
