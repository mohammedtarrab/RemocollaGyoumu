import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { TranslateService } from '@ngx-translate/core';
import { DateTranslatePipe } from 'src/app/shared/pipes/dateTranslate.pipe';
/**
 * Angular component for rendering contract status cells in an ag-Grid.
 * This component is used as a custom cell renderer for displaying contract status in an ag-Grid.
 */
@Component({
  selector: 'app-action-edit',
  template: `
    <div class="status-wrapper" [matTooltip]="getMessage()">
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
        padding: 4px 0;
        min-width: 70%;
        text-align: center;
        border-radius: var(--borderRadius);
      }
      .active {
        background-color: #badced;
        color: var(--active-contract-color);
      }
      .new {
        background-color: var(--new-contract-bg-color);
        color: var(--new-contract-color);
      }
      .draft {
        background-color: var(--draft-contract-bg-color);
        color: var(--draft-contract-color);
      }
      .rescinded {
        background-color: var(--rescinded-contract-bg-color);
        color: var(--statusRed);
      }
      .expired {
        background-color: var(--rescinded-contract-bg-color);
        color: var(--statusRed);
      }
    `,
  ],
})
export class ContractStatusCell implements ICellRendererAngularComp {
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractList;
  public cell?: ICellRendererParams;

  constructor(
    private translate: TranslateService,
    private datePipe: DateTranslatePipe
  ) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  /**
   * Checks and returns the status class based on the contract status.
   * @returns {string} The status class.
   */
  checkStatus(): string {
    const status = this.cell.data.status;
    if (status === 1) {
      return 'new';
    } else if (status === 2) {
      return 'active';
    } else if (status === 3) {
      return 'draft';
    } else if (status === 4) {
      return 'expired';
    } else {
      return 'rescinded';
    }
  }

  /**
   * Gets the message for the tooltip based on contract activation or rescindment.
   * @returns {string} The tooltip message.
   */
  getMessage() {
    let active = this.cell.data.activeContract;
    let rescinded = this.cell.data.rescindedContract;
    if (active && this.cell.data.status !== 2) {
      active = this.datePipe.transform(active, this.translate.currentLang);
      return this.translate.instant('employee-contract-management.activations-notice', { date: active });
    } else if (rescinded && this.cell.data.status !== 5) {
      rescinded = this.datePipe.transform(rescinded, this.translate.currentLang);
      return this.translate.instant('employee-contract-management.rescinded-notice', { date: rescinded });
    }
    return '';
  }

  /**
   * Refreshes the cell renderer with new parameters.
   * @param {ICellRendererParams} params - Parameters for the cell rendering.
   * @returns {boolean} Returns true after refreshing the renderer.
   */
  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
}
