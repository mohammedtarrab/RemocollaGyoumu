import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from '../../../../shared/services/dialog.service';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  template: ` <span> {{ accessTranslation + '.' + getStatus(status) | translate }}</span> `,
  styles: [``],
})
export class ProjectStatusCell implements ICellRendererAngularComp {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.closedProjectsList;
  public cell: ICellRendererParams;
  status;
  constructor(private dialog: DialogService) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
    this.status = params.value;
  }

  refresh(params: ICellRendererParams): boolean {
    return false;
  }
  getStatus(value) {
    return value == 1
      ? 'not-started-yet'
      : value == 2
      ? 'started'
      : value == 3
      ? 'canceled'
      : value == 4
      ? 'completed'
      : '';
  }
}
