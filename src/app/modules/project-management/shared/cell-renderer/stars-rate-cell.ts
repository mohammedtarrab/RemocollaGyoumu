import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from '../../../../shared/services/dialog.service';

@Component({
  template: `
    <div class="rate-board">
      <ng-container *ngFor="let x of [1, 2, 3, 4, 5]">
        <mat-icon *ngIf="x <= rating && x - rating !== 0.5"> star </mat-icon>
        <mat-icon *ngIf="x > rating && x - rating !== 0.5"> star_border </mat-icon>
        <mat-icon *ngIf="x - rating == 0.5"> star_half </mat-icon>
      </ng-container>
      <!-- star_half
       star_border  -->
    </div>
  `,
  styles: [
    `
      .rate-board {
        background: #f2f3f2;
        border-radius: 5px;
        padding: 5px;
        width: fit-content;
        display: flex;
      }
    `,
  ],
})
export class StarRateCell implements ICellRendererAngularComp {
  public cell: ICellRendererParams;
  rating;
  constructor(private dialog: DialogService) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
    this.rating = params.value;
  }

  refresh(params: ICellRendererParams): boolean {
    return false;
  }
}
