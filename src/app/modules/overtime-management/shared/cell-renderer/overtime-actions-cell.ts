import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ActivatedRoute, Router } from '@angular/router';
import { OvertimeListService } from '../../services/overtime-list.service';

@Component({
  selector: 'app-action-edit',
  template: ` <div class="action-buttons" *ngIf="data.isConfirm == 2">
    <button mat-stroked-button color="yellow" (click)="edit()">
      <mat-icon svgIcon="edit_list"></mat-icon>
    </button>
    <button mat-stroked-button color="save" class="confirm" (click)="confirm()">
      <mat-icon svgIcon="confirm_icon"></mat-icon>
    </button>
  </div>`,
  styles: [
    `
      .confirm {
        background-color: var(--white) !important;
      }
    `,
  ],
})
export class OvertimeActionsCell implements ICellRendererAngularComp {
  accessTranslation = availableRoutes.overtimeManagement + '.' + availableRoutes.overtimeList;
  id: number;
  data;
  params: ICellRendererParams;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private overtimeListService: OvertimeListService
  ) {}
  agInit(params: ICellRendererParams): void {
    this.data = params.data;
    this.id = params.data.id;
    this.params = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.id = params.data.id;
    return true;
  }
  public edit() {
    this.router.navigate([availableRoutes.viewOvertime, this.id, availableRoutes.editOvertime], {
      relativeTo: this.route,
    });
  }
  public confirm(): void {
    this.overtimeListService.confirmOvertime(+this.id).subscribe(res => {
      this.params.api.applyTransaction({
        update: [{ ...this.params.data, isConfirm: 3 }],
      });
      this.params.api.redrawRows();
    });
  }
}
