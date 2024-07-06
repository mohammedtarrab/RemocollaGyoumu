import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { BusinessKeywordsDialog } from '../dialogs/business-keywords/business-keywords.dialog';
/**
 * Angular component for rendering business keywords as chips in ag-Grid cells.
 */
@Component({
  selector: 'app-business-keywords-cell',
  template: `<!-- Chips -->
    <div class="m34 d-flex">
      <mat-chip-list cdkDropList cdkDropListOrientation="horizontal" class="only-read-chips">
        <mat-chip
          [title]="item['name']"
          *ngFor="let item of array; let i = index"
          class="chips-box"
          [style.backgroundColor]="item.color"
          selected>
          {{ item['name'] }}
        </mat-chip>
        <span class="array-number" *ngIf="array.length !== 0">
          {{ '(' + array.length + ')' }}
        </span>
        <mat-icon *ngIf="array.length > 0" svgIcon="eye" (click)="openDetailsDialog()"></mat-icon>
      </mat-chip-list>
    </div> `,
  styles: [
    `
      .m34 ::ng-deep {
        .mat-chip.mat-standard-chip.mat-chip-selected.mat-primary {
          min-width: 25px !important;
          max-width: 80px !important;
          overflow: hidden;
          text-overflow: ellipsis !important;
          text-wrap: nowrap;
          width: fit-content !important;
        }
      }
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
          &:hover .array-number {
            visibility: hidden;
          }
        }
        .array-number {
          position: absolute !important;
          font-size: 10px;
          right: 5px;
        }
      }
    `,
  ],
})
export class BusinessKeywordsCell implements ICellRendererAngularComp {
  array = [];
  accessTranslation = availableRoutes.salesManagement + '.' + availableRoutes.salesList;

  constructor(private dialogService: DialogService) {}

  agInit(params: ICellRendererParams<any, any>): void {
    if (params.value) this.array = params.value;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    return false;
  }

  openDetailsDialog() {
    this.dialogService.openDialog(BusinessKeywordsDialog, {
      width: '400px',
      height: '350px',
      data: {
        array: this.array,
        accessTranslation: this.accessTranslation,
      },
    });
  }
}
