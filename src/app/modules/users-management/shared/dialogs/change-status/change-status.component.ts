import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UsersManagementService } from '../../../users-management.service';
import { GroupListData } from '../../interfaces/group-list-data.interface';
/**
 * A confirmation dialog to activate/deactivate user.
 */
@Component({
  selector: 'app-change-status',
  templateUrl: './change-status.component.html',
  styleUrls: ['./change-status.component.scss'],
})
export class ChangeStatusComponent implements OnInit {
  public accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.usersList;
  user: any;
  group: GroupListData;
  userName: string;
  groupName: string;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<UsersManagementService>
  ) {}

  ngOnInit(): void {
    const data = this.data.data.data;
    this.data.group ? (this.group = data) : (this.user = data);
    this.userName = this.user?.nameFamilyKanji + ' ' + this.user?.nameKanji;
  }

  cancel() {
    this.dialogRef.close();
  }
}
