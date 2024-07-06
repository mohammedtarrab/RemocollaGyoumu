import { Component, OnInit, Inject } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { GroupListData } from 'src/app/modules/users-management/shared/interfaces/group-list-data.interface';
import { UsersManagementService } from 'src/app/modules/users-management/users-management.service';
/**
 * Angular component for viewing a users group.
 */
@Component({
  selector: 'app-view-group',
  templateUrl: './view-group.component.html',
  styleUrls: ['./view-group.component.scss'],
})
export class ViewGroupComponent implements OnInit {
  public accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.groupList;
  dialogData: GroupListData;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data,
    public dialogRef: MatDialogRef<ViewGroupComponent>,
    private router: Router,
    private userManagement: UsersManagementService
  ) {}

  ngOnInit(): void {
    this.userManagement.getGroupInfo(this.data, true).subscribe(res => {
      this.dialogData = res;
    });
    this.dialogData = this.data;
  }

  /**
   * Navigates to the edit page for the users group.
   */
  onEditGroup() {
    if (this.dialogData.frozen) return;
    this.router.navigateByUrl(`layout/users-management/groups-list/edit/${this.data}`);
    this.dialogRef.close();
  }
}
