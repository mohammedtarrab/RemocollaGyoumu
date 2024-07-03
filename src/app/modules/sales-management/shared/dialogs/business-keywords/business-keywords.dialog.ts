import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormGroup } from '@angular/forms';
/**
 * Angular component representing a dialog for managing business keywords.
 */
@Component({
  selector: 'business-keywords-dialog-user',
  templateUrl: './business-keywords.dialog.html',
  styleUrls: ['./business-keywords.dialog.scss'],
})
export class BusinessKeywordsDialog implements OnInit {
  businessKeywordsFormGroup: FormGroup;
  array = [];
  name: string = '';

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<BusinessKeywordsDialog>
  ) {}

  ngOnInit(): void {
    this.array = this.data.array;
  }

  cancel() {
    this.dialogRef.close();
  }

  save() {
    this.dialogRef.close(this.businessKeywordsFormGroup.value);
  }
}
