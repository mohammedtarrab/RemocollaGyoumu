import { Component, Input } from '@angular/core';

@Component({
  selector: 'm23-stars-rate',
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
        border-radius: 5px;
        padding: 5px;
        width: fit-content;
        display: flex;
      }
    `,
  ],
})
export class StarsRateComponent {
  @Input() rating;
}
