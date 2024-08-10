import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'entries-links-dialog-user',
  templateUrl: './entries-links.dialog.html',
  styleUrls: ['./entries-links.dialog.scss'],
})
export class EntriesLinksDialog implements OnInit {
  constructor(@Inject(MAT_DIALOG_DATA) public data: any, private dialogRef: MatDialogRef<EntriesLinksDialog>) {}

  ngOnInit(): void {}

  cancel() {
    this.dialogRef.close();
  }
}
