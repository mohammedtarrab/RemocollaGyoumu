import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { DateTranslatePipe } from 'src/app/shared/pipes/dateTranslate.pipe';
/**
 * This component is responsible for translate the date.
 */
@Component({
  selector: 'app-date-edit',
  template: `
    <span>
      {{ value | dateTranslate: translate.currentLang }}
    </span>
  `,
  providers: [DateTranslatePipe],
})
export class DateCell implements ICellRendererAngularComp {
  value;
  constructor(public translate: TranslateService) {}
  agInit(params: ICellRendererParams<any, any>): void {
    this.value = params.value;
  }
  refresh(params: ICellRendererParams<any, any>): boolean {
    this.value = params.value;
    return true;
  }
}
