import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { AccountCategory } from '../../../../interfaces/category.interfaces';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { CategoriesDialogComponent } from 'src/app/modules/accounts-management/shared/categories-dialog/categories-dialog.component';
/**
 * Angular component for rendering categories in the Ag-Grid for accounts.
 */
@Component({
  template: `
    <div class="d-flex" *ngIf="categories">
      <mat-chip-list cdkDropList cdkDropListOrientation="horizontal" class="only-read-chips">
        <mat-chip
          *ngFor="let category of categories; let i = index"
          class="chips-box"
          [style.backgroundColor]="category.color"
          selected>
          {{ category['name'] }}
        </mat-chip>
        <span class="roles-number" *ngIf="categories.length !== 0">
          {{ '(' + categories.length + ')' }}
        </span>
        <mat-icon *ngIf="categories.length > 0" svgIcon="eye" (click)="viewCategories()"></mat-icon>
      </mat-chip-list>
    </div>
  `,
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
export class CategoriesCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;
  categories: AccountCategory[];

  constructor(private dialog: DialogService) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
    this.categories = params.data.categories ? params.data.categories : params.data.linkedAccounts;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }

  /**
   * Opens a dialog to view categories.
   */
  viewCategories() {
    this.dialog.openDialog(CategoriesDialogComponent, {
      height: '70vh',
      width: '35vw',
      data: this.categories,
    });
  }
}
