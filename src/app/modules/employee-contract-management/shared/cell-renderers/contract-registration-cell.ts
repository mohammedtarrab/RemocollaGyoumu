import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { TranslateService } from '@ngx-translate/core';
/** Cell only for Showing Contract Registration Date */
@Component({
  template: `
    <span>
      {{ cell.data.contractRegistrationDate | dateTranslate: translate.currentLang }}
    </span>
  `,
  styles: [``],
})
export class ContractRegistrationCell implements ICellRendererAngularComp {
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractList;
  public cell?: ICellRendererParams;

  constructor(public translate: TranslateService) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
}
