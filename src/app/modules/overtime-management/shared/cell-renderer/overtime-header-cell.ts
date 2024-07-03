import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  template: ` {{ name }} `,
  styles: [``],
})
export class OvertimeHeaderCell implements IHeaderAngularComp {
  public name;
  public accessTranslation = availableRoutes.overtimeManagement + '.' + availableRoutes.overtimeList;
  constructor(public translate: TranslateService) {}
  agInit(params: IHeaderParams<any>): void {
    // if (params.displayName.indexOf('-') > 0 || params.displayName === 'absence') {
    this.name = this.translate.instant(this.accessTranslation + '.' + params.displayName);
    // } else {
    //   this.name = params.displayName;
    // }
  }
  refresh(params: IHeaderParams<any>): boolean {
    return true;
  }
}
