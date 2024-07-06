import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { groupColors } from 'src/app/modules/users-management/shared/constants/colors';
import { Role } from 'src/app/modules/users-management/shared/interfaces/role.interface';
import { UsersManagementService } from 'src/app/modules/users-management/users-management.service';

@Component({
  selector: 'app-first-group-stepper',
  templateUrl: './first-group-stepper.component.html',
  styleUrls: ['./first-group-stepper.component.scss'],
})
/**
 * this component is responsible of the first step of the stepper component.
 */
export class FirstGroupStepperComponent implements OnInit {
  @Input() firstFormGroup: UntypedFormGroup;
  colors = groupColors;
  accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.groupList + '.add-group-first';
  constructor(private userManagementService: UsersManagementService) {}
  allRoles: Role[] = [];
  ngOnInit(): void {
    this.userManagementService.getAllRoles().subscribe((res: any) => {
      this.allRoles = res;
    });
  }

  /**
   * this method is responsible of returning the selected roles.
   */
  getSelectedRoles() {
    return this.firstFormGroup.get('role_id').value;
  }

  /**
   * this method is called when the user click on a role to add it the all roles array.
   * @param {any} current - the role that you wish to add.
   */
  addRoles(current: any) {
    this.allRoles[this.allRoles.findIndex(el => el.id === current.id)]['selected'] = true;
    this.firstFormGroup.get('role_id').value.push(current);
    this.firstFormGroup.get('role_id').setValue(this.firstFormGroup.get('role_id').value);
  }

  /**
   * this method is triggered by clicking the X button located in the role chip.
   * @param {number} role_id - the role id that you wish to remove.
   *    */
  onToppingRemoved(role_id: number) {
    this.allRoles[this.allRoles.findIndex(arr => arr.id === role_id)]['selected'] = false;
    this.firstFormGroup.get('role_id').setValue(this.allRoles.filter(role => role.selected === true));
  }

  getControl(field: string) {
    return this.firstFormGroup.get(field);
  }

  /**
   * this method is triggered by clicking the checkbox next to the role name and is responsible of adding or removing the role.
   * @param {number} ev - the checkbox event includes a value that can either be true or false.
   */
  public flipRole(ev: any, current: any) {
    if (ev.checked) {
      this.addRoles(current);
    } else {
      this.onToppingRemoved(current.id);
    }
  }

  /**
   * this method is triggered by clicking the color icon to change the group color.
   * @param {number} e - the color that you wish to select.
   *    */
  onChangeColor(e) {
    this.firstFormGroup.get('color').setValue(e);
  }
}
