import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { EmploymentTypeEnum } from '../../../shared/enums/employment_type.enum';
/** Component for displaying the employee type (Full time - Director manager) */
@Component({
  selector: 'epm-employment-type',
  template: `
    <div *ngIf="this.params.value">
      {{ 'employment-types.' + this.enum[this.params.value] | translate }}
    </div>
  `,
})
export class EmploymentTypeCell implements ICellRendererAngularComp {
  public params: ICellRendererParams;
  public enum = EmploymentTypeEnum;

  agInit(params: ICellRendererParams): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.params = params;
    return false;
  }
}
