import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { M7RenewDateDialog } from '../../dialogs/m7-renew-date/m7-renew-date.dialog';
import { camelToKebab } from 'src/app/shared/functions/camelToKebabCase';
/**
 * Component for rendering M7 date cells in the ag-Grid.
 */
@Component({
  selector: 'app-m7-date-cell',
  template: `
    <p *ngIf="isDate">{{ params.value | dateTranslate: translate.currentLang }}</p>
    <button *ngIf="!isDate" (click)="renew($event)">
      <span> {{ 'buttons.expired' | translate }} </span>
      <span style="display:none"> {{ 'buttons.renew' | translate }} </span>
    </button>
  `,
  styles: [
    `
      button {
        border-radius: 4px;
        cursor: pointer;
        background-color: #fdeae7;
        color: #ee4732;
        width: 100px;
        padding: 8px 0;
        display: flex;
        justify-content: center;
        font-weight: 500;
        border: none;
        outline: none;
      }
      button:hover span:first-child {
        display: none !important;
      }
      button:hover span:last-child {
        display: block !important;
      }
    `,
  ],
})
export class M7DateCellComponent implements ICellRendererAngularComp {
  accessTranslation = availableRoutes.vehiclesManagement + '.' + availableRoutes.vehiclesList;
  params: ICellRendererParams;
  isDate: boolean = false;

  constructor(
    public translate: TranslateService,
    private dialog: DialogService
  ) {}

  agInit(params: ICellRendererParams<any, any>): void {
    this.params = params;
    if (typeof this.params.value == 'string') {
      this.isDate = true;
    }
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    return false;
  }

  /**
   * Opens the dialog for renewing the date.
   * @param event - The click event.
   */
  renew(event) {
    event.stopPropagation();
    this.dialog.openDialog(M7RenewDateDialog, {
      width: '400px',
      height: '205px',
      data: {
        accessTranslation: this.accessTranslation,
        columnName: camelToKebab(this.params.column.getColId()),
      },
    });
  }
}
