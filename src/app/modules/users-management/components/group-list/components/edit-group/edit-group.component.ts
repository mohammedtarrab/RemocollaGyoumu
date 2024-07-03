import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { groupColors } from 'src/app/modules/users-management/shared/constants/colors';
import { UsersManagementService } from 'src/app/modules/users-management/users-management.service';
/**
 * Angular component for editing a group of users.
 */
@Component({
  selector: 'app-edit-group',
  templateUrl: './edit-group.component.html',
  styleUrls: ['./edit-group.component.scss'],
})
export class EditGroupComponent implements OnInit {
  public accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.groupList;
  public formGroup: UntypedFormGroup;
  colors = groupColors;
  groupName: string = '';
  id: number;

  constructor(
    private route: ActivatedRoute,
    private fb: UntypedFormBuilder,
    private userManagementService: UsersManagementService,
    private location: Location
  ) {
    this.formGroup = this.fb.group({
      name: [null, [Validators.required]],
      color: [null],
      description: [null],
      role_id: [[]],
      user_id: [[]],
    });
    this.id = +this.route.snapshot.paramMap.get('id');
  }

  /**
   * Gets the control for a specific field in the form group.
   * @param {string} field The name of the form field.
   * @returns {*} The form control.
   */
  getControl(field: string): any {
    return this.formGroup.get(field);
  }

  /**
   * Lifecycle hook called after the component is created.
   */
  ngOnInit(): void {
    this.userManagementService.getGroupInfo(this.id).subscribe(res => {
      this.groupName = res.name;
      this.formGroup.setValue(res);
    });
  }

  /**
   * Navigates back to the previous location.
   */
  cancel(): void {
    this.location.back();
  }

  /**
   * Updates the user group information.
   */
  onUpdateGroup(): void {
    let finalForm = this.fb.group({
      name: [],
      description: [],
      color: [],
      role_id: [[]],
      user_id: [[]],
    });

    finalForm.patchValue(this.formGroup.value);
    const roles = finalForm.get('role_id').value;
    const users = finalForm.get('user_id').value;

    finalForm.patchValue({
      role_id: roles.filter(el => el.selected === true).map(el => el.id),
      user_id: users.filter(el => el.selected === true).map(el => el.id),
      color: this.formGroup.get('color').value,
    });

    this.userManagementService.editGroup(this.id, finalForm.value).subscribe({
      next: res => {
        this.location.back();
        // This Message Is Not Handled Yet, We Keep It For The Next Version.
        // this.notify.showNotification(res.message, 'success');
      },
    });
  }
}
