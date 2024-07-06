import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';

interface ExcelErrors {
  attribute: string;
  errors: string[];
  row: string;
  values: ExcelTemplate;
}

interface ExcelTemplate {
  email: string;
  employee_number: number;
  family_name_kanji: string;
  family_name_katakana: string;
  name_kanji: string;
  name_katakana: string;
  password: string;
}

/** Handles showing the server errors when we upload an Excel file to the server */
@Component({
  selector: 'app-show-excel-server-error-dialog',
  templateUrl: './show-excel-server-error-dialog.component.html',
  styleUrls: ['./show-excel-server-error-dialog.component.scss'],
})
export class ShowExcelServerErrorDialogComponent implements OnInit {
  accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.usersList + '.import-excel-errors';
  excelErrors: ExcelErrors[];
  m4InstructionErrors: any[];
  message: string;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<ShowExcelServerErrorDialogComponent>
  ) {
    dialogRef.disableClose = true;
  }

  ngOnInit(): void {
    this.excelErrors = this.data.excelErrors;
    this.m4InstructionErrors = this.data.m4InstructionErrors;
    this.message = this.data.message;
  }

  closeDialog() {
    this.dialogRef.close(this.data);
  }

  clearDialogContent() {
    this.dialogRef.close();
  }
}
