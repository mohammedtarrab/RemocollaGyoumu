import { Component, ElementRef, ViewChild } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ContractListService } from '../../services/contract-list.service';

export interface ICustomHeaderParams {
  menuIcon: string;
}

@Component({
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportContractsList()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-contracts-list' | translate }}</span>
        </button>
      </mat-menu>
    </div>
  `,
  styles: [
    `
      :host {
        display: flex;
        align-items: center;
      }
      .header-excel {
        width: 100% !important;
        display: flex !important;
        align-items: center !important;
        justify-content: flex-end !important;
      }
      .sort-icon {
        height: 10px !important;
        line-height: 10px !important;
      }
      .header-cell {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;
      }
    `,
  ],
})
export class ContractMenuHeaderCell implements IHeaderAngularComp {
  public componentParent;
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractList;
  public params;
  public cell?: ICellRendererParams;
  public rowData = [];

  constructor(private contractListService: ContractListService) {}

  agInit(params: IHeaderParams & ICustomHeaderParams): void {
    this.params = params;
    this.componentParent = this.params.context.componentParent;
  }

  refresh(params: IHeaderParams) {
    return false;
  }

  exportContractsList() {
    this.contractListService.exportContractsList(this.componentParent.date);
  }
}
