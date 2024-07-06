import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
/** Ag-grid Cell for showing employee Date */
@Component({
  selector: 'epm-date-cell',
  template: `
    <div class="user-cell" *ngIf="this.cell.value">
      {{ this.cell.value | dateTranslate: this.translateService.currentLang : false : true }}
    </div>
  `,
  styles: [
    `
      .user-cell {
        display: inherit;
      }
    `,
  ],
})
export class EpmDateCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;

  constructor(public translateService: TranslateService) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
}
