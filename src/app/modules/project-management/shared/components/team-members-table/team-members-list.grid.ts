import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { ColDef, ColGroupDef, ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AddNewTeamMembersDialog } from '../../dialogs/new-team-members/new-team-members.dialog';
import { AddProjectActionCell } from './add-project-action.cell';
import { M23Member } from '../../../interfaces/project-charter.interface';
import { CharterService } from '../../../services/charter.service';
import { ActivatedRoute } from '@angular/router';
import { M23StatusCell } from './status-cell';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { RoleResponsibilitiesDialogComponent } from '../../dialogs/role-responsibilities-dialog/role-responsibilities-dialog.component';
import { ImageCell } from 'src/app/shared/components/image-cell/image-cell.component';
import { SpentHoursCell } from '../../cell-renderer/spent-hours-cell';
import { TecrisCell } from '../../cell-renderer/tecris-cell';
import { NumberCellComponent } from 'src/app/shared/components/ag-grid/cellRenderer/number-cell.component';
import { SaleComponent } from 'src/app/modules/sales-management/components/sale/sale.component';
/**
 * Angular component representing a list of team members in an Ag-Grid.
 */
@Component({
  selector: 'app-team-members-list',
  template: `
    <button
      [matTooltip]="
        closedProject ? ('tooltip.project-closed' | translate) : ('tooltip.click-to-add-a-new-team-members' | translate)
      "
      [ngClass]="{ 'custom-disabled-button': closedProject }"
      (click)="addTeamMember()"
      mat-stroked-button
      color="primary"
      class="btn-icon bg-white mb-1">
      <mat-icon svgIcon="add" class="mr-05"></mat-icon>
      {{ accessTranslation + '.new-team-members' | translate }}
    </button>
    <ag-grid-angular
      class="ag-theme-balham list-grid closed-projects-list"
      [gridOptions]="gridOptions"
      (gridReady)="gridReady($event)"
      [overlayNoRowsTemplate]="noRowsTemplate"
      [headerHeight]="60"
      [suppressPaginationPanel]="true"
      [rowHeight]="50"
      style="height: 500px">
    </ag-grid-angular>
  `,
})
export class TeamMembersListGrid extends AgGridComponent implements OnInit, OnChanges, OnDestroy {
  /**
   * Input property representing the form array control for team members and that's mean the component called from (Comapny Projects).
   * @type {AbstractControl}
   */
  @Input('arrayControl') arrayControl: AbstractControl;
  /**
   * Input property representing the list of team members.
   * @type {M23Member[]}
   */
  @Input('teamMembers') teamMembers: M23Member[];
  /**
   * Input property indicating whether the project is closed.
   * @type {boolean}
   */
  @Input('closedProject') closedProject: boolean = false;
  /** We use this to hide the pagination from the route when we use tables without pagination in Ag grid */
  @Input('addNewProject') addNewProject: boolean = false;
  override showPaginate = false;
  private columnDefs: (ColDef | ColGroupDef)[];
  private projectId: number;
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsList;
  noRowsTemplate: any;
  constructor(
    public transChild: TranslateService,
    public charterService: CharterService,
    private dialog: DialogService,
    route: ActivatedRoute
  ) {
    super(transChild);
    this.projectId = route.snapshot.params['id'];
    this.columnDefs = [
      {
        field: 'number',
        headerName: 'number',
        flex: 0.5,
      },
      {
        field: 'id',
        headerName: 'id',
        flex: 0.5,
      },
      {
        field: 'image',
        width: 50,
        cellRenderer: ImageCell,
      },
      {
        field: 'teamMember',
        headerName: 'team-member',
        flex: 1,
        cellRenderer: (params: ICellRendererParams) => {
          return `
          <div> ${params.value ? params.value : params.data.nameFamilyKanji + ' ' + params.data.nameKanji}
          </div>`;
        },
        tooltipField: 'teamMember',
      },
      {
        field: 'role',
        headerName: 'role',
        flex: 0.75,
        tooltipField: 'role',
      },
      {
        field: 'tecris',
        headerName: 'tecris',
        flex: 0.75,
        cellRenderer: TecrisCell,
      },
      {
        field: 'department',
        headerName: 'department',
        flex: 0.75,
        cellRenderer: (params: ICellRendererParams) => {
          return `<div> ${
            params.data.department?.name
              ? params.data.department?.name
              : typeof params.data.department === 'string'
                ? params.data.department
                : ''
          }</div>`;
        },
      },
      {
        headerName: 'hours-spent',
        field: 'spentHours',
        flex: 0.75,
        cellRenderer: SpentHoursCell,
      },
      {
        headerName: 'status',
        field: 'status',
        flex: 0.6,
        cellRenderer: M23StatusCell,
      },
      {
        field: 'responsibilities',
        headerName: 'responsibilities',
        flex: 2,
        tooltipField: 'responsibilities',
      },
      {
        field: 'action',
        cellRenderer: AddProjectActionCell,
        width: 110,
        pinned: 'right',
      },
    ];
    this.gridOptions = {
      ...this.defaultGridOptions,
      pagination: false,
      paginationPageSize: null,
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.teamMembers && changes['teamMembers']?.currentValue) {
      this.gridOptions.api?.setRowData(changes['teamMembers']?.currentValue);
    }
  }

  initAgGrid() {}

  gridReady(e) {
    if (this.arrayControl) {
      this.gridOptions.columnApi.setColumnVisible('status', false);
      this.gridOptions.columnApi.setColumnVisible('spentHours', false);
    }
  }

  /**
   * Adds a new team member to the project.
   */
  addTeamMember() {
    if (this.closedProject) return;
    const rowData = [];
    this.gridOptions.api.forEachNode(node => {
      rowData.push({
        ...node.data,
        employee: {
          nameFamilyKanji: node.data?.employee?.nameFamilyKanji,
          nameKanji: node.data?.employee?.nameKanji,
          image: node.data?.image || node.data?.personalDetail?.image || node.data?.personalDetails?.image,
          department: node.data.department,
        },
        selected: true,
      });
    });
    /** After adding we should delete the selected members from the service map */
    this.charterService.membersMapIds.clear();
    this.dialog
      .openDialog(AddNewTeamMembersDialog, {
        width: '1000px',
        height: '600px',
        data: { members: rowData, id: this.projectId, fetchAllEmps: this.arrayControl ? true : false },
      })
      .subscribe(data => {
        if (data) {
          const members = data.map(m => {
            return {
              ...m,
              department: m.employee.department,
              teamMember: m.employee.nameFamilyKanji + ' ' + m.employee.nameKanji,
              id: m.id,
            };
          });

          if (this.arrayControl) {
            this.arrayControl.setValue(members);
            this.gridOptions.api.setRowData(members);
            this.gridOptions.api.refreshCells({ force: true });
          } else {
            const dataMembers = [];
            data.map(m => {
              const index = rowData.findIndex(e => {
                return e.id === m.id;
              });
              if (index === -1) {
                // dataMembers.push({
                //   ...m,
                //   teamMember: m.employee.nameFamilyKanji + ' ' + m.employee.nameKanji,
                //   id: m.id,
                // });
                dataMembers.unshift({
                  ...m,
                  teamMember: m.employee.nameFamilyKanji + ' ' + m.employee.nameKanji,
                  id: m.id,
                });
            }});
            this.charterService.addProjectTeamMembers(this.projectId, dataMembers).subscribe(v => {
              this.charterService.triggerProjectDetails.emit('ignore');
            });
          }
        }
      });
  }

  /**
   * Edits the details of a team member.
   * @param {*} cell - Cell information of the team member.
   */
  editTeamMember(cell: any) {
    this.dialog
      .openDialog(RoleResponsibilitiesDialogComponent, {
        size: 'm',
        data: { role: cell.data.role, responsibilities: cell.data.responsibilities, tecris: cell.data.tecris },
      })
      .subscribe(res => {
        if (res) {
          const updatedMember = {
            ...cell.data,
            id: cell.data.id,
            role: res.role,
            responsibilities: res.responsibilities,
            // tecris: res.tecris,
          };
          if (this.arrayControl) {
            cell.api.applyTransaction({
              update: [
                {
                  ...updatedMember,
                  teamMember: cell.data.teamMember || cell.data.nameFamilyKanji + ' ' + cell.data.nameKanji,
                  status: cell.data.status,
                  department: cell.data.department?.name || '',
                  selected: true,
                },
              ],
            });
            cell.api.refreshCells({ force: true });
            this.arrayControl.value[this.arrayControl.value.findIndex(el => el.id == updatedMember.id)] = updatedMember;
          } else {
            this.charterService.addProjectTeamMembers(this.projectId, [updatedMember], true).subscribe(v => {
              cell.api.applyTransaction({
                update: [
                  {
                    ...updatedMember,
                    teamMember: cell.data.teamMember || cell.data.nameFamilyKanji + ' ' + cell.data.nameKanji,
                    status: cell.data.status,
                    department: cell.data.department?.name || '',
                    selected: true,
                  },
                ],
              });
              cell.api.refreshCells({ force: true });
            });
          }
        }
      });
  }

  /**
   * Deletes a team member from the project.
   * @param {M23Member} member - Team member to be deleted.
   */
  deleteTeamMember(member: M23Member) {
    if (this.arrayControl) {
      this.charterService.membersMapIds.delete(member.id);
      let index = this.arrayControl.value.findIndex(memberId => {
        member.id === memberId;
      });
      this.gridOptions.api.applyTransaction({ remove: [member] });
      this.arrayControl.value.splice(index, 1);
    } else {
      this.dialog
        .openDialog(DeleteDialogComponent, {
          size: 's',
          data: {
            title: 'team-member',
            nameToDelete: `${member.nameFamilyKanji + ' ' + member.nameKanji}`,
            msg: 'delete-msg',
          },
        })
        .subscribe((result: string) => {
          if (result)
            this.charterService.deleteTeamMember(this.projectId, member.id).subscribe(v => {
              this.gridOptions.api.applyTransaction({ remove: [member] });
              this.charterService.triggerProjectDetails.emit('ignore');
            });
        });
    }
  }

  /**
   * Lifecycle hook: Called when the component is destroyed.
   * @override
   */
  override ngOnDestroy() {
    /**
     * Fire the parent ngOnDestroy to avoid losing any logic.
     */
    super.ngOnDestroy();
    /**
     * Then clears the map of member IDs in the CharterService when the component is destroyed.
     */
    this.charterService.membersMapIds.clear();
  }
}
