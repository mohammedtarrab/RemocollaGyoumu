import { Component, Inject, OnInit } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Role } from 'src/app/modules/users-management/shared/interfaces/role.interface';
/**
 * Shows the roles in a dialog contains chips roles.
 */
@Component({
  selector: 'app-view-roles',
  templateUrl: './view-roles.component.html',
  styleUrls: ['./view-roles.component.scss'],
})
export class ViewRolesComponent implements OnInit {
  public accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.usersList;
  roles: Role[] = [];
  name: string = '';
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}

  ngOnInit(): void {
    this.roles = this.data.roles;
    this.name = this.data.name === undefined ? this.data.nameFamilyKanji + ' ' + this.data.nameKanji : this.data.name;
  }
}
