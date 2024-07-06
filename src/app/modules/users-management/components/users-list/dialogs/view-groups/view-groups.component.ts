import { Component, OnInit } from '@angular/core';
import { availableRoutes } from '../../../../../../core/constants/routes';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';
import { GroupListData } from 'src/app/modules/users-management/shared/interfaces/group-list-data.interface';
/**
 * This is responsible for view group chips in a dialog.
 */
@Component({
  selector: 'app-view-groups',
  templateUrl: './view-groups.component.html',
  styleUrls: ['./view-groups.component.scss'],
})
export class ViewGroupsComponent implements OnInit {
  public accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.usersList;
  groups: GroupListData[];
  userName: string;

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {
    this.groups = data.groups;
    this.userName = data.nameFamilyKanji + ' ' + data.nameKanji;
  }

  ngOnInit(): void {}
}
