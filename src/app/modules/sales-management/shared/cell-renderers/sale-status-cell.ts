import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
/**
 * Angular component for rendering the sale status in an ag-Grid cell.
 */
@Component({
  selector: 'app-sale-status',
  template: `
    <div class="status-wrapper">
      <div class="status" class="{{ checkStatus() }}">
        {{ accessTranslation + '.' + checkStatus() | translate }}
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
      }
      .status-wrapper {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        width: 100%;
      }
      .status {
        padding: 4px 10px;
        min-width: 70%;
        text-align: center;
        border-radius: var(--borderRadius);
      }
      .proposal {
        background-color: #badced;
        color: var(--active-contract-color);
      }
      .accepted {
        background-color: var(--new-contract-bg-color);
        color: var(--new-contract-color);
      }
      .rejected {
        background-color: var(--rescinded-contract-bg-color);
        color: var(--statusRed);
      }
      .closed {
        background-color: var(--draft-contract-bg-color);
        color: var(--draft-contract-color);
      }
    `,
  ],
})
export class SaleStatusCell implements ICellRendererAngularComp {
  params;
  value;
  accessTranslation = availableRoutes.salesManagement + '.' + availableRoutes.salesList;

  constructor() {}

  agInit(params: ICellRendererParams<any, any>): void {
    this.params = params;
    this.value = params.value;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    // throw new Error('Method not implemented.');
    return false;
  }

  /**
   * Determines the CSS class based on the sale status.
   * @returns {string} CSS class for the sale status.
   */
  checkStatus(): string {
    const status = this.value;
    if (status === 1) {
      return 'proposal';
    } else if (status === 2) {
      return 'accepted';
    } else if (status === 3) {
      return 'rejected';
    } else {
      return 'closed';
    }
  }

  ngOnInit(): void {}
}
