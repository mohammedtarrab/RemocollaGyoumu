import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ActivatedRoute } from '@angular/router';

/**
 * Angular component representing an action cell for adding, editing, and deleting projects.
 */
@Component({
  selector: 'app-action-edit',
  template: ` <span *ngIf="!cell.context.componentParent.closedProject" class="action-buttons ">
    <button mat-stroked-button (click)="onEditMember()" color="yellow" class="edit-row-icon-cell">
      <mat-icon svgIcon="edit_list"></mat-icon>
    </button>
    <button
      mat-stroked-button
      color="red"
      (click)="onDeleteGroup()"
      [disabled]="+cell?.data?.spentHours > 0"
      [matTooltip]="+cell?.data?.spentHours > 0 ? (accessTranslation + '.no-delete' | translate) : ''"
      [matTooltipShowDelay]="300">
      <mat-icon svgIcon="delete_bin" class="delete"></mat-icon>
    </button>
  </span>`,
  styles: [
    `
      .mat-stroked-button.mat-yellow {
        margin-right: 5px;
      }
      .action-buttons {
        display: flex !important;
        align-items: center;
        justify-content: center;
      }
    `,
  ],
})
export class AddProjectActionCell implements ICellRendererAngularComp {
  /**
   * Translation key for access.
   * @type {string}
   */
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;

  /**
   * Reference to the current cell parameters.
   * @type {ICellRendererParams}
   */
  public cell?: ICellRendererParams;

  /**
   * Data associated with the cell.
   * @type {*}
   */
  public data: any;

  /**
   * Flag indicating whether the component is in inline mode.
   * @type {boolean}
   */
  public inlineMode: boolean = false;

  /**
   * The project ID.
   * @type {number}
   */
  public projectId: number;

  /**
   * Creates an instance of AddProjectActionCell.
   * @param {ActivatedRoute} route - ActivatedRoute for accessing route parameters.
   */
  constructor(route: ActivatedRoute) {
    this.projectId = +route.snapshot.params['id'];
  }

  /**
   * Lifecycle hook: Called after the component is initialized.
   * @param {ICellRendererParams} params - Cell renderer parameters.
   */
  agInit(params: ICellRendererParams): void {
    this.cell = params;
    this.data = params.data;
  }

  /**
   * Lifecycle hook: Called to refresh the cell.
   * @param {ICellRendererParams} params - Cell renderer parameters.
   * @returns {boolean}
   */
  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }

  /**
   * Handles the click event for editing a team member.
   */
  onEditMember() {
    this.cell.context.componentParent.editTeamMember(this.cell);
  }

  /**
   * Handles the click event for deleting a team member.
   */
  onDeleteGroup() {
    this.cell.context.componentParent.deleteTeamMember(this.cell.data);
    this.cell.api.refreshCells({ force: true });
  }
}
