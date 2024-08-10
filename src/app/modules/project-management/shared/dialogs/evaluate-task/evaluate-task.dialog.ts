import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'evaluate-task-dialog-user',
  templateUrl: './evaluate-task.dialog.html',
  styleUrls: ['./evaluate-task.dialog.scss'],
})
export class EvaluateTaskDialog implements OnInit {
  rate: { quality: number; productivity: number };
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<EvaluateTaskDialog>
  ) {}

  ngOnInit(): void {
  }

  getRate(rate) {
    this.rate = rate;
  }
}
