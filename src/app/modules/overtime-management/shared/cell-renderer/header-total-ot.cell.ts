import { Component } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { OvertimeListService } from '../../services/overtime-list.service';
import { WindowService } from 'src/app/shared/services/window.service';
import { TranslateService } from '@ngx-translate/core';
// import { ActivatedRoute } from '@angular/router';
import { OvertimeDetailsComponent } from '../../components/overtime-details/overtime-details.component';

export interface ICustomHeaderParams {
  menuIcon: string;
}

@Component({
  selector: 'app-custom-header',
  template: `
    <div class="header-excel">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportOvertimeListHours()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-overtime-hours-list' | translate }}</span>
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
export class HeaderTotalOTCell implements IHeaderAngularComp {
  public accessTranslation = availableRoutes.overtimeManagement + '.' + availableRoutes.overtimeList;
  params: IHeaderParams;
  componentParent: any;
  name: string;
  // id: number;
  constructor(
    private overtimeListService: OvertimeListService,
    private translate: TranslateService,
    public parent: OvertimeDetailsComponent

    // private route: ActivatedRoute
  ) {
    // this.id = this.route.snapshot.params['id'];
  }

  agInit(params: IHeaderParams & ICustomHeaderParams): void {
    this.params = params;
  }

  refresh(params: IHeaderParams) {
    return false;
  }

  exportOvertimeListHours() {
    let componentParent = this.params?.context?.componentParent.parent;
    let name = componentParent.data.employeeName;
    this.overtimeListService
      .exportOvertimeListHours(this.parent.id)
      .subscribe(res =>
        WindowService.exportExcelFile(
          res,
          `${this.translate.instant(this.accessTranslation + '.overtime-hours-list')}__${name}`
        )
      );
  }
}
