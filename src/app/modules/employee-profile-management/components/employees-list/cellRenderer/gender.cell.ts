import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { GenderEnum } from '../../../shared/enums/gender.enum';
/** Component for displaying the gender of the employee (Male - Female). */
@Component({
  selector: 'epm-gender',
  template: `
    <div *ngIf="this.params.value">
      {{ 'gender.' + this.enum[this.params.value] | translate }}
    </div>
  `,
})
export class EmpGenderCell implements ICellRendererAngularComp {
  public params: ICellRendererParams;
  public enum = GenderEnum;

  agInit(params: ICellRendererParams): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.params = params;
    return false;
  }
}
