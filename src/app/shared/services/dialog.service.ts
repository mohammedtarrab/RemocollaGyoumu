import { NoopScrollStrategy } from '@angular/cdk/overlay';
import { ComponentType } from '@angular/cdk/portal';
import { Injectable, TemplateRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { GridApi } from 'ag-grid-community';
import { take } from 'rxjs';
/** For viewing the passed dialog component with some configurations */
@Injectable({
  providedIn: 'root',
})
export class DialogService {
  size = {
    s: { width: '30vw', height: '32vh' },
    m: { width: '30vw', height: '60vh' },
    l: { width: '50vw', height: '90vh' },
    xl: { width: '90vw', height: '90vh' },
  };

  constructor(private dialog: MatDialog) {}

  openDialog(
    component: ComponentType<any> | TemplateRef<any>,
    options: {
      width?: string;
      height?: string;
      size?: 's' | 'm' | 'l' | 'xl';
      panelClass?: string;
      backdropClass?: string;
      data?: any;
    } = {
      width: '100%',
      height: '60vh',
      size: 'l',
      panelClass: 'custom-dialog-container',
      backdropClass: 'backdropBackground',
    },
    gridApi?: GridApi
  ) {
    if (options?.size === undefined) {
      return this.dialog
        .open(component, {
          ...options,
          scrollStrategy: new NoopScrollStrategy(),
        })
        .afterClosed()
        .pipe(take(1));
    }
    return this.dialog
      .open(component, {
        ...options,
        width: this.size[options?.size]?.width,
        height: this.size[options?.size]?.height,
        scrollStrategy: new NoopScrollStrategy(),
      })
      .afterClosed()
      .pipe(take(1));
  }
}
