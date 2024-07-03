import { Component, OnInit, Input } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
/**
 * Angular component representing a roles group for user management.
 */
@Component({
  selector: 'app-roles-group',
  templateUrl: './roles-group.component.html',
  styleUrls: ['./roles-group.component.scss'],
})
export class RolesGroupComponent implements OnInit {
  public accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.groupList;

  @Input() public editGroup: UntypedFormGroup;
  allRoles = [];
  constructor() {}

  ngOnInit(): void {
    this.editGroup?.valueChanges.subscribe(v => {
      this.allRoles = v.role_id;
    });
  }
  getAllRoles() {
    return (this.editGroup.get('role_id') as UntypedFormControl).value;
  }

  getSelectedRoles() {
    return this.editGroup.get('role_id').value.filter(el => el.selected === true);
  }

  addRoles(role: any) {
    this.allRoles[this.allRoles.findIndex(el => el.id === role.id)]['selected'] = true;
    this.editGroup.get('role_id').setValue(this.allRoles);
  }
  onToppingRemoved(role_id: number) {
    this.allRoles[this.allRoles.findIndex(el => el.id === role_id)]['selected'] = false;
    this.editGroup.get('role_id').setValue(this.allRoles);
  }
  public flipRole(ev: any, current: any) {
    if (ev.checked) {
      this.addRoles(current);
    } else {
      this.onToppingRemoved(current.id);
    }
  }
}
