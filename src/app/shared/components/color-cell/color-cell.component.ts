import { Component, OnInit } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
/** Shared color viewer */
@Component({
  selector: 'app-color-cell',
  template: `
    <div
      *ngIf="params?.data?.project?.color || params?.data?.color || params?.value"
      [style.--color]="params?.data?.project?.color || params?.data?.color || params?.value"
      class="color"></div>
  `,
  styles: [
    `
      .color {
        display: block;
        width: 30px;
        height: 30px;
        background-color: var(--color);
        border-radius: 50%;
        border: 1px solid rgba(0, 0, 0, 0.2);
      }
    `,
  ],
})
export class ColorCell implements OnInit, ICellRendererAngularComp {
  params: ICellRendererParams;

  constructor() {}

  agInit(params: ICellRendererParams<any, any>): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    this.params = params;
    return true;
  }

  ngOnInit(): void {}
}
