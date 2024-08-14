import { Component, OnInit } from '@angular/core';
import { GridReadyEvent } from 'ag-grid-community';
import { TeamMembersGrid } from './ag-grid/team-members.grid';
import { SelectableEmployeesListDialog } from '../../../shared/dialogs/selectable-employees-list/selectable-employees-list.dialog';
@Component({
  selector: 'team-members',
  templateUrl: `./team-members.component.html`,
  styleUrls: ['./team-members.component.scss'],
})
export class TeamMembersComponent extends TeamMembersGrid implements OnInit {
  date;
  accountsManagementData;
  id: number;
  canAddTeamMember = false;
  canDeleteTeamMember = false;
  canChangeTeamMemberStatus = false;
  projectManger: any;
  rowData = [];
  isClosedProject: boolean = false;

  override ngOnInit(): void {
    this.id = this.charterService.id;
    super.ngOnInit();
  }

  gridReady(event: GridReadyEvent) {
    this.initAgGrid();
  }

  initAgGrid() {
    this.charterService.getProjectTeamMembers(this.id, false).subscribe(res => {
      this.rowData = res.data.teamMembers;
      this.projectManger = res.data.projectManager;
      this.isClosedProject = [3, 4].includes(res.data.status);
      this.charterService.isClosedProject = this.isClosedProject;
      this.canAddTeamMember = res.canAddTeamMember;
      this.charterService.canDeleteTeamMember = res.canDeleteTeamMember;
      this.charterService.canChangeTeamMemberStatus = res.canChangeTeamMemberStatus;
      super.setRowData(this.rowData);
    });
  }

  updatePage(e) {
    this.catchPagination(e);
    this.initAgGrid();
  }

  // updateFilter(e) {
  //   this.catchFilterData(e?.formValue);
  //   this.initAgGrid();
  // }

  addTeamMember() {
    this.dialog
      .openDialog(SelectableEmployeesListDialog, {
        width: '800px',
        height: '560px',
        data: {
          editMode: false,
          id: this.id,
        },
      })
      .subscribe(data => {
        if (data) {
          this.gridOptions.api.setRowData(data);
          // this.charterService.addProjectTeamMembers(this.id, { employeeIds: data }).subscribe(res => {
          // });
        }
      });
  }
  updateFilter(e) {
    this.catchFilterData(e?.formValue);
    this.initAgGrid();
  }
}
