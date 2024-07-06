import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomersManagementService } from '../../services/customers-management.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';

@Component({
  selector: 'app-action-edit',
  template: ` <div>
    <button mat-stroked-button color="yellow" [matTooltip]="'buttons.edit' | translate" (click)="edit()">
      <mat-icon svgIcon="edit_list"></mat-icon>
    </button>
    <button mat-stroked-button color="red" (click)="onDelete()" [matTooltip]="'buttons.delete' | translate">
      <mat-icon svgIcon="delete_bin" class="delete"></mat-icon>
    </button>
  </div>`,
})
export class CustomersActionsCell implements ICellRendererAngularComp {
  accessTranslation = availableRoutes.overtimeManagement + '.' + availableRoutes.overtimeList;
  id: number;
  data;
  params: ICellRendererParams;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private customersManagementService: CustomersManagementService,
    private dialog: DialogService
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
    this.router.navigate(['customer', this.id, 'edit'], {
      relativeTo: this.route,
    });
  }

  onDelete() {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '30vw',
        height: '30vh',
        data: {
          title: 'customer',
          nameToDelete: this.data.categoryFour,
          msg: 'delete-msg',
        },
      })
      .subscribe(data => {
        if (data) {
          this.customersManagementService.deleteCategory(this.id).subscribe({
            next: res => {
              this.params.api.applyTransaction({ remove: this.params.api.getSelectedRows() });
            },
          });
        }
      });
  }
}
