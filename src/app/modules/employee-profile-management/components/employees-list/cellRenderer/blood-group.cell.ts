import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
/** Responsible for view the blood group via calling its component m2-blood-group. */
@Component({
  selector: 'epm-blood-group',
  template: ` <m2-blood-group [info]="params.value"></m2-blood-group> `,
})
export class EmpBloodCell implements ICellRendererAngularComp {
  public params: ICellRendererParams;

  agInit(params: ICellRendererParams): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.params = params;
    return false;
  }
}
