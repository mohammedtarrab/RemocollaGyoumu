import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
/**
 * This component is responsible for toggle the checkbox of roles & groups checboxes.
 */
@Component({
  selector: 'checkbox-renderer',
  template: `
    <mat-checkbox
      class="group-checkbox"
      color="primary"
      (click)="checkedHandler($event)"
      [checked]="params?.node?.isSelected()">
    </mat-checkbox>
  `,
  styles: [
    `
      mat-checkbox.group-checkbox {
        position: relative !important;
        z-index: -1 !important;
      }
    `,
  ],
})
export class CheckboxRenderer implements ICellRendererAngularComp {
  public params: ICellRendererParams;
  constructor() {}

  refresh(): boolean {
    return true;
  }

  agInit(params): void {
    this.params = params;
  }

  checkedHandler(event) {
    event.checked;
    this.params?.node?.setSelected(event.checked);
  }
}
