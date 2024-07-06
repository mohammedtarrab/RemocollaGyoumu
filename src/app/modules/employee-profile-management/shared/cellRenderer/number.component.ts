import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
/** Ag-grid Cell for showing Employee number */

@Component({
  selector: 'epm-custom-number',
  template: `
    <div class="em-number">
      <div class="btn" *ngIf="params.data.filled === 'false'"></div>
      {{ params.value }}
    </div>
  `,
  styles: [
    `
      .btn {
        width: 15px;
        height: 15px;
        background: var(--primaryColor);
        border-radius: 100%;
      }
      .em-number {
        display: flex;
        column-gap: 1em;
        align-items: center;
      }
    `,
  ],
})
export class EmployeeNumberCell implements ICellRendererAngularComp {
  public params: ICellRendererParams;

  agInit(params: ICellRendererParams): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.params = params;
    return false;
  }
}
