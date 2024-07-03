import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { UsersManagementService } from '../../../users-management.service';
import { User } from '../../interfaces/user.interface';
/**
 * This is responisble for show the main user details with Roles & Groups.
 */
@Component({
  selector: 'app-dialog',
  templateUrl: './user-info-dialog.component.html',
  styleUrls: ['./user-info-dialog.component.scss'],
})
export class UserInfoDialogComponent implements OnInit {
  public accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.usersList;
  userInfo: any;
  show: boolean;

  constructor(
    @Inject(MAT_DIALOG_DATA) data: any,
    private router: Router,
    public dialogRef: MatDialogRef<UserInfoDialogComponent>,
    private authenticationService: AuthenticationService,
    private route: ActivatedRoute,
    private usersManagementService: UsersManagementService
  ) {
    this.userInfo = data.user;
    this.show = data.show;
  }

  ngOnInit(): void {
    this.getUserInfo(this.userInfo.id);
  }

  getUserInfo(userId: number) {
    this.usersManagementService.getUserInfo(userId).subscribe((user: User) => {
      this.userInfo = user;
    });
  }

  /**
   * This navigate you to the edit page of user.
   */
  moveToEditUser() {
    if (this.userInfo.frozen) return;
    this.dialogRef.close();
    this.router.navigateByUrl(`layout/users-management/users-list/edit/${this.userInfo.id}`);
  }

  /**
   * This make you impersonate the user you want via its id and do what ever you want as if you were the same user.
   */
  impersonateUser() {
    this.authenticationService.impersonateUser(this.userInfo.id);
  }

  cancel() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }
}
