import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
/**
 * This component is responsible for check all page list rows.
 */
@Component({
  selector: 'checkbox-renderer',
  template: `
    <mat-checkbox color="primary" (change)="checkedAll($event)" [checked]="params?.node?.isSelected()"> </mat-checkbox>
  `,
})
export class HeaderCheckboxRenderer implements ICellRendererAngularComp {
  public params: ICellRendererParams;
  public renderTwoList;
  constructor() {}

  refresh(): boolean {
    return true;
  }

  agInit(params): void {
    this.params = params;
  }

  checkedAll(event) {
    this.params?.api.forEachNode((row, index) => {
      row.setData({ ...row.data, index });
      row.setSelected(event.checked);
    });
  }
}
