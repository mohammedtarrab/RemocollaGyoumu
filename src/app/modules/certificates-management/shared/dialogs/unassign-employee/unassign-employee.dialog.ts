import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'unassign-employee-dialog-user',
  templateUrl: './unassign-employee.dialog.html',
  styleUrls: ['./unassign-employee.dialog.scss'],
})
export class UnassignEmployeeDialog implements OnInit {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<UnassignEmployeeDialog>,
    private fb: FormBuilder
  ) {}
  ngOnInit(): void {}
  cancel() {
    this.dialogRef.close();
  }
  save() {
    this.dialogRef.close('unassign');
  }
}
