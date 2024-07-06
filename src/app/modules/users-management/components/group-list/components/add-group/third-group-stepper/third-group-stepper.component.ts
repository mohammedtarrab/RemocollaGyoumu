import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UserInfoDialogComponent } from 'src/app/modules/users-management/shared/dialogs/user-info/user-info-dialog.component';
import { UsersManagementService } from 'src/app/modules/users-management/users-management.service';
import { DialogService } from 'src/app/shared/services/dialog.service';

@Component({
  selector: 'app-third-group-stepper',
  templateUrl: './third-group-stepper.component.html',
  styleUrls: ['./third-group-stepper.component.scss'],
})
/**
 * this component is responsible of the third step of the stepper component.
 */
export class ThirdGroupStepperComponent implements OnInit {
  constructor(
    private matDialog: MatDialog,
    private usersManagementService: UsersManagementService,
    private dialog: DialogService
  ) {}
  @Input() thirdFormGroup: UntypedFormGroup;
  data: any;
  accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.groupList + '.add-group-three';
  ngOnInit(): void {
    this.data = this.thirdFormGroup.value;
    this.thirdFormGroup?.valueChanges.subscribe(v => {
      this.data = v;
    });
  }

  /**
   * this method is responsible for getting the selected roles from the first stepper.
   */
  getSelectedRoles() {
    return this.data.role_id.filter(el => el.selected === true);
  }

  /**
   * this method is responsible for opening the dialog to view the user info.
   * @param {number} id - the id of the user you that you have selected
   */
  openUserInfo(id: number) {
    this.matDialog.closeAll();
    this.usersManagementService.getUserInfo(id).subscribe(res => {
      this.dialog.openDialog(UserInfoDialogComponent, {
        height: '90vh',
        width: '50vw',
        data: { show: false, user: res },
      });
    });
  }
}
