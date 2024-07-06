import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AnimationOptions } from 'ngx-lottie';
/** Shared template for viewing any dialog in this app. here we manage the container (template) config. */
@Component({
  selector: 'app-custom-dialog',
  templateUrl: './custom-dialog.component.html',
  styleUrls: ['./custom-dialog.component.scss'],
})
export class CustomDialogComponent implements OnInit {
  @Input() headerTemplate: TemplateRef<any>;
  @Input() sectionTemplate: TemplateRef<any>[];
  @Input() messageTemplate: TemplateRef<any>;
  @Input() footerTemplate: TemplateRef<any>;
  @Input() dialogRef: MatDialogRef<any>;
  @Input() hideClose: boolean;
  @Input() hideCloseIcon: boolean = false;
  @Input() centralize: boolean;
  @Input() centralizeFooter: boolean;
  @Input() data: any;
  @ViewChild('dialogContainer') dialogContainer: HTMLElement;

  loaderSvg: AnimationOptions = {
    path: '../../../../../assets/icons/json/inside-loader.json',
  };

  constructor(private dialog: MatDialog) {}

  closeDialog() {
    this.dialogRef ? this.dialogRef.close() : this.dialog.closeAll();
  }

  ngOnInit(): void {
    const activeElement = document.activeElement as HTMLElement;
    activeElement.blur();
  }
}
