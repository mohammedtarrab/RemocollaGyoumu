import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
/**
 * Angular component for rendering sale business categories in ag-Grid cells.
 */
@Component({
  selector: 'app-sale-status',
  template: `
    <div class="status-wrapper">
      {{ accessTranslation + '.' + checkBusinessCategory() | translate }}
    </div>
  `,
})
export class SaleBusinessCategoryCell implements ICellRendererAngularComp {
  params;
  value;
  accessTranslation = availableRoutes.salesManagement + '.' + availableRoutes.salesList;

  constructor() {}

  agInit(params: ICellRendererParams<any, any>): void {
    this.params = params;
    this.value = params.value;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    this.params = params;
    this.value = params.value;
    return true;
  }

  /**
   * Checks the business category based on the provided status and returns the corresponding translation key.
   * @returns {string} Translation key for the business category.
   */
  checkBusinessCategory(): string {
    const status = this.value;
    switch (status) {
      case 1:
        return 'construction';
      case 2:
        return 'design';
      case 3:
        return 'investigation';
      case 4:
        return 'design-and-investigation';
      case 5:
        return 'public-sector-support';
      case 6:
        return 'surveying';
      default:
        return '';
    }
  }

  ngOnInit(): void {}
}
