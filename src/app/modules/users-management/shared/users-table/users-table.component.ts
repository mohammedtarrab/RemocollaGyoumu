import { Component, Input, OnInit } from '@angular/core';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { UserInfoDialogComponent } from '../dialogs/user-info/user-info-dialog.component';
/**
 * This is responsible for showing the User info dialog.
 */
@Component({
  selector: 'um-users-table',
  templateUrl: './users-table.component.html',
  styleUrls: ['./users-table.component.scss'],
})
export class UsersTableComponent implements OnInit {
  @Input('data') data;
  @Input('skipInactive') skipInactive;

  constructor(private dialog: DialogService) {}

  ngOnInit(): void {}

  openUserInfo(id: number) {
    this.dialog.openDialog(UserInfoDialogComponent, {
      height: '90vh',
      width: '50vw',
      data: { show: false, user: { id: id } },
    });
  }
}
