import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'app-action-edit',
  template: `
    <div class="shield_icon" *ngIf="isProjectManager">
      <mat-icon svgIcon="shield" [matTooltip]="'Project manager'"></mat-icon>
    </div>
  `,
  styles: [
    `
      .shield_icon {
        scale: 1.2;
        > mat-icon {
          cursor: inital !important;
        }
      }
    `,
  ],
})
export class ShieldCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;
  projectManagerId: number;
  public isProjectManager: boolean = false;

  constructor() {}

  agInit(params: ICellRendererParams<any, any>): void {
    this.cell = params;
    this.projectManagerId = this.cell?.context.componentParent.projectManger?.id;
    this.isProjectManager = this.cell?.data?.id === this.projectManagerId;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    this.isProjectManager = this.cell?.data?.id === this.projectManagerId;
    return true;
  }
}
