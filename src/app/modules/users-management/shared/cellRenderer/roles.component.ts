import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { ViewRolesComponent } from '../../components/users-list/dialogs/view-roles/view-roles.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { Role } from '../interfaces/role.interface';
/**
 * This component Shows the roles chips
 */
@Component({
  selector: 'app-action-edit',
  template: `<!-- Chips -->
    <div class="d-flex">
      <mat-chip-list cdkDropList cdkDropListOrientation="horizontal" class="only-read-chips">
        <mat-chip
          *ngFor="let role of roles; let i = index"
          class="chips-box"
          [style.backgroundColor]="role.color"
          selected>
          {{ role['title'] }}
        </mat-chip>
        <span class="roles-number" *ngIf="roles.length !== 0">
          {{ '(' + roles.length + ')' }}
        </span>
        <mat-icon *ngIf="roles.length > 0" svgIcon="eye" (click)="openRolesDialog()"></mat-icon>
      </mat-chip-list>
    </div> `,
  styles: [
    `
      .chips-box {
        width: 100px;
        text-overflow: ellipsis !important;
        display: block;
        overflow: hidden;
        white-space: nowrap;
        line-height: 1;
      }
      ::ng-deep {
        .ag-cell-wrapper,
        .only-read-chips {
          width: 100% !important;
        }
        .only-read-chips {
          position: relative !important;
          .mat-icon {
            position: absolute !important;
            right: 5px;
            visibility: hidden;
          }
          &:hover .mat-icon {
            visibility: visible;
          }
          &:hover .roles-number {
            visibility: hidden;
          }
        }
        .roles-number {
          position: absolute !important;
          font-size: 10px;
          right: 5px;
        }
      }
    `,
  ],
})
export class RolesCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;
  groupId: number;
  roles: Role[];

  constructor(private dialog: DialogService) {}

  ngOnInit(): void {}

  openRolesDialog() {
    this.dialog.openDialog(ViewRolesComponent, {
      size: 'm',
      data: this.cell.data,
    });
  }

  agInit(params: ICellRendererParams): void {
    this.cell = params;
    this.roles = params.value;
    this.groupId = params.data.id;
  }
  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
}
