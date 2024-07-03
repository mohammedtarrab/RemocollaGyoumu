import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'app-action-edit',
  template: `<div
    class="circle"
    style="--bg-color : {{
      params.data?.isConfirm === 3 ? '#edf7ed' : params.data?.isConfirm === 1 ? '#e8f4fe' : '#edf7ed'
    }};--color : {{ params.data?.isConfirm === 3 ? '#4CAF50' : params.data?.isConfirm === 1 ? '#2196F3' : '#4CAF50' }}">
    {{
      params.data.isConfirm==3
        ? (accessTranslation + '.confirmed' | translate)
        : params.data.isConfirm==1
        ? (accessTranslation + '.new' | translate)
        : (accessTranslation + '.unconfirmed' | translate)
    }}
  </div>`,
  styles: [
    `
      .circle {
        /* width: 10px;
        height: 10px; */
        padding: 0.1rem 0.2rem;
        display: flex;
        justify-content: center;
        border-radius: 8px;
        background-color: var(--bg-color);
        color: var(--color);
      }
    `,
  ],
})
export class OvertimeConfirmedCell implements ICellRendererAngularComp {
  accessTranslation = availableRoutes.overtimeManagement + '.' + availableRoutes.overtimeList;
  params: ICellRendererParams;
  constructor() {}

  agInit(params: ICellRendererParams): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams): boolean {
    return false;
  }
}
