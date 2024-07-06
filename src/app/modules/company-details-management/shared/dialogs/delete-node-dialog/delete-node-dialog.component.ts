import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
/** For Deleting node in Company deptartments structure */
@Component({
  selector: 'app-delete-node-dialog',
  templateUrl: './delete-node-dialog.component.html',
  styleUrls: ['./delete-node-dialog.component.scss'],
})
export class DeleteNodeDialogComponent implements OnInit {
  public accessTranslation = 'delete-dialog';

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<DeleteNodeDialogComponent>
  ) {}

  ngOnInit(): void {}

  onDelete(): void {
    this.dialogRef.close('delete');
  }

  closeDialog() {
    this.dialogRef.close();
  }
}
