import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
/** Cell view chat icon on transactions rows used for link the transactions with a chat discussion (Not implmented yet because its related to M18) */
@Component({
  template: ` <button mat-stroked-button color="red-chat">
    <mat-icon *ngIf="cell.data.comments === null" svgIcon="chat_white_icon"></mat-icon>
  </button>`,
  styles: [
    `
      .mat-icon {
        scale: 1.1;
      }
    `,
  ],
})
export class ChatCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
}
