import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'app-action-edit',
  template: `
    <div class="shield_icon" *ngIf="cell.data?.isManager">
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

  constructor() {}

  agInit(params: ICellRendererParams<any, any>): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    return true;
  }
}
