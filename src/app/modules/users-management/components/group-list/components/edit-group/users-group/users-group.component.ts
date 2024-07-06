import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UserInfoDialogComponent } from 'src/app/modules/users-management/shared/dialogs/user-info/user-info-dialog.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
/**
 * Angular component representing a group of users for user management.
 */
@Component({
  selector: 'app-users-group',
  templateUrl: './users-group.component.html',
  styleUrls: ['./users-group.component.scss'],
})
export class UsersGroupComponent implements OnInit {
  @Input() public editGroup: UntypedFormGroup;
  public accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.groupList;
  public allUsers = [];

  constructor(private dialog: DialogService) {}

  ngOnInit(): void {
    this.editGroup?.valueChanges.subscribe(v => {
      this.allUsers = v.user_id;
    });
  }

  /**
   * Gets all users from the form group.
   * @returns {any[]} Array of all users.
   */
  getAllUsers(): any[] {
    const activeUsers = this.editGroup.get('user_id').value;
    return activeUsers.filter(user => user.frozen === false);
  }

  /**
   * Gets the selected users from the form group.
   * @returns {any[]} Array of selected users.
   */
  getSelectedUsers(): any[] {
    return this.editGroup.get('user_id').value.filter(el => el.selected === true);
  }

  /**
   * Adds a user to the form group.
   * @param {*} user The user to be added.
   */
  addUser(user: any): void {
    this.allUsers[this.allUsers.findIndex(el => el.id === user.id)]['selected'] = true;
    this.editGroup.get('user_id').setValue(this.allUsers);
  }

  /**
   * Removes a user from the form group.
   * @param {number} role_id The ID of the user to be removed.
   */
  onToppingRemoved(role_id: number): void {
    this.allUsers[this.allUsers.findIndex(el => el.id === role_id)]['selected'] = false;
    this.editGroup.get('user_id').setValue(this.allUsers);
  }

  /**
   * Opens the user info dialog.
   * @param {*} event The event triggering the opening of the dialog.
   * @param {number} id The ID of the user for which the info is to be displayed.
   */
  openUserInfo(event: any, id: number): void {
    event.stopPropagation();
    this.dialog.openDialog(UserInfoDialogComponent, {
      height: '90vh',
      width: '50vw',
      data: { show: false, user: { id } },
    });
  }

  /**
   * Handles the flipping of a user (select/deselect).
   * @param {*} current The current user.
   */
  public flipUser(current: any): void {
    if (!current.selected) this.addUser(current);
    else this.onToppingRemoved(current.id);
  }
}
