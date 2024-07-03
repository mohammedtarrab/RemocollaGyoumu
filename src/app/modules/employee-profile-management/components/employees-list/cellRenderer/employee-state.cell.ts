import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
/** Component for displaying the employee status (Employed, Resigned, On Leave) as a button "badge" colored shape */
@Component({
  selector: 'em-pro-state',
  template: ` <div>
    <button type="button" mat-stroked-button class="employed-btn hidden-btn" *ngIf="this.cell.value === 1">
      {{ 'buttons-status.employed' | translate }}
    </button>
    <button type="button" mat-stroked-button class="resigned-btn hidden-btn" *ngIf="this.cell.value === 3">
      {{ 'buttons-status.resigned' | translate }}
    </button>
    <button type="button" mat-stroked-button class="leave-btn hidden-btn" *ngIf="this.cell.value === 2">
      {{ 'buttons-status.on-leave' | translate }}
    </button>
  </div>`,
  /** Note that we're using buttons styles file here. */
  styles: [
    `
      @import '../../../shared/styles/buttons.scss';
      .hidden-btn {
        pointer-events: none !important;
      }
    `,
  ],
})
export class StateCellAction implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;

  constructor() {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
}
