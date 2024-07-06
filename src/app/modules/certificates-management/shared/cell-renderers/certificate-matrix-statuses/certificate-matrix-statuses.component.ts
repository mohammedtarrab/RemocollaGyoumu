import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from 'src/app/shared/services/dialog.service';

@Component({
  selector: 'app-certificates-list-actions',
  template: `
    <span *ngIf="!cell.value"> - </span>
    <span
      *ngIf="cell.value"
      [style.--color]="
        cell.value == 1 ? '#e3301a' : cell.value == 2 ? '#fecd00' : cell.value == 3 ? '#166e5e' : 'transparent'
      "></span>
  `,
  styles: [
    `
      :host {
        text-align: center;
      }
      span {
        display: block;
        width: 16px;
        height: 16px;
        background-color: var(--color);
        border-radius: 50%;
      }
    `,
  ],
})
export class CertificateMatrixStatusesComponent {
  cell: ICellRendererParams;
  constructor(private dialog: DialogService) {}
  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }
  refresh(params: ICellRendererParams): boolean {
    return false;
  }
}
