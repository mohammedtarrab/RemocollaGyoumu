import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { DepartmentEnum } from '../../../shared/enums/department.enum';
/** Responsible for view the department of the employee via using departments Enum. */
@Component({
  selector: 'epm-department',
  template: `
    <div *ngIf="this.params.value">
      {{ 'department.' + this.enum[this.params.value] | translate }}
    </div>
  `,
})
export class EmpDepartmentCell implements ICellRendererAngularComp {
  public params: ICellRendererParams;
  public enum = DepartmentEnum;

  agInit(params: ICellRendererParams): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.params = params;
    return false;
  }
}
