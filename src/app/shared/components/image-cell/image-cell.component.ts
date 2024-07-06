import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
/** Image shared cell viewer */
@Component({
  selector: 'image-cell',
  template: ` <img [src]="url" /> `,
  styles: [
    `
      :host {
        display: flex;
      }
      img {
        width: 35px;
        height: 35px;
        border-radius: 100%;
      }
    `,
  ],
})
export class ImageCell implements ICellRendererAngularComp {
  url: string = '';

  constructor() {}

  ngOnInit(): void {}

  agInit(params: ICellRendererParams<any, any>): void {
    this.url = params.value || params.data?.employee?.image || params.data.personalDetail?.image;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    return false;
  }
}
