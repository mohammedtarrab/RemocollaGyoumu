import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';

/**
 * Angular component representing a cell renderer for project status in AG-Grid.
 */
@Component({
  template: `
    <span class="project-status" [ngStyle]="getStatusStyles" *ngIf="statusLabel">
      {{ accessTranslation + '.' + statusLabel | translate }}
    </span>
  `,
  styles: [
    `
      .project-status {
        padding: 0 15px;
        height: 30px;
        display: block;
        border-radius: 0.3rem;
        width: fit-content;
        line-height: 30px;
      }
    `,
  ],
})
export class ProjectStatusCell implements ICellRendererAngularComp {
  public accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.closedProjectsList;
  public cell: ICellRendererParams;
  public status;
  /**
   * Status label for display.
   * @type {string}
   */
  public statusLabel: string;
  /**
   * Styles for displaying the project status.
   * @type {{ [key: string]: string }}
   */
  public getStatusStyles: { [key: string]: string };

  agInit(params: ICellRendererParams): void {
    this.cell = params;
    this.status = params.value;
    this.statusLabel = this.getStatusLabel(this.status);
    this.getStatusStyles = this.getStatusStylesForStatus(this.status);
  }

  refresh(params: ICellRendererParams): boolean {
    return false;
  }

  /**
   * Gets the `label` corresponding to the project status value.
   * @private
   * @param {*} value - Project status value.
   * @returns {string} - Corresponding status label.
   */
  private getStatusLabel(value): string {
    switch (value) {
      case 1:
        return 'not-started-yet';
      case 2:
        return 'started';
      case 3:
        return 'canceled';
      case 4:
        return 'completed';
      default:
        return 'not-created';
    }
  }

  /**
   * Gets the `styles` corresponding to the project status value.
   * @private
   * @param {*} value - Project status value.
   * @returns {{ [key: string]: string }} - Styles for displaying the project status.
   */
  private getStatusStylesForStatus(value): { [key: string]: string } {
    switch (value) {
      case 1:
        return {
          'background-color': '#5BAFC54D',
          color: '#5BAFC5',
        };
      case 2:
        return {
          'background-color': '#FFE5B2',
          color: '#FFAA00',
        };
      case 3:
        return {
          'background-color': '#f2d2d0',
          color: '#ff6b6b',
        };
      case 4:
        return {
          'background-color': '#cdedd1',
          color: '#8ed797',
        };
      default:
        return {
          'background-color': '#35423F33',
          color: '#000000B3',
        };
    }
  }
}
