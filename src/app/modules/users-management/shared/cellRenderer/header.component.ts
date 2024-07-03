import { Component, ElementRef, SecurityContext, ViewChild } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IHeaderParams } from 'ag-grid-community';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UsersManagementService } from '../../users-management.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { ShowExcelServerErrorDialogComponent } from 'src/app/shared/components/show-excel-server-error-dialog/show-excel-server-error-dialog.component';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { TranslateService } from '@ngx-translate/core';
import { WindowService } from 'src/app/shared/services/window.service';
import { DomSanitizer } from '@angular/platform-browser';

export interface ICustomHeaderParams {
  menuIcon: string;
}
/**
 * This component is responsible for showing the Three Dots icon actions in Users List.
 */
@Component({
  selector: 'app-custom-header',
  template: `
    <div class="header-cell" *ngIf="this.params.displayName">
      <!-- <mat-icon class="sort-icon" svgIcon="sort" *ngIf="sortedArray.includes(params.column.getColId())"></mat-icon> -->
      {{ this.params.displayName }}
    </div>

    <div class="header-excel" *ngIf="!this.params.displayName">
      <button mat-icon-button [matMenuTriggerFor]="menu">
        <mat-icon svgIcon="more_icon"></mat-icon>
      </button>
      <mat-menu #menu="matMenu" class="menu">
        <button mat-menu-item (click)="exportUsersList()">
          <mat-icon svgIcon="export_excel"></mat-icon>
          <span>{{ accessTranslation + '.export-users' | translate }}</span>
        </button>
        <button mat-menu-item (click)="exportUsersTemplate()">
          <mat-icon svgIcon="export_template"></mat-icon>
          <span>{{ accessTranslation + '.export-template' | translate }}</span>
        </button>

        <label for="export-template" mat-menu-item (click)="resetInput()">
          <input
            #takeInput
            accept=".xlsx"
            type="file"
            id="export-template"
            class="d-none"
            (input)="importUsersTemplate($event)" />
          <mat-icon svgIcon="import_excel"> </mat-icon>
          <span>{{ accessTranslation + '.import-template' | translate }}</span>
        </label>

        <!-- <button mat-menu-item (click)="printUsersList()">
          <mat-icon svgIcon="print"></mat-icon>
          <span>{{ accessTranslation + '.print' | translate }}</span>
        </button> -->
      </mat-menu>
    </div>
  `,
  styles: [
    `
      :host {
        display: flex;
        align-items: center;
      }
      .header-excel {
        width: 100% !important;
        display: flex !important;
        align-items: center !important;
        justify-content: flex-end !important;
      }
      .sort-icon {
        height: 10px !important;
        line-height: 10px !important;
      }
      .header-cell {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;
      }
    `,
  ],
})
export class HeaderCell implements IHeaderAngularComp {
  @ViewChild('takeInput', { static: false }) InputVar: ElementRef;
  public componentParent;
  public accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.usersList;
  public params!: IHeaderParams & ICustomHeaderParams;
  public cell?: ICellRendererParams;

  constructor(
    private usersManagementService: UsersManagementService,
    private dialog: DialogService,
    private notify: notifierService,
    private translate: TranslateService,
    protected sanitizer: DomSanitizer
  ) {}

  agInit(params: IHeaderParams & ICustomHeaderParams): void {
    this.params = params;
    this.componentParent = this.params.context.componentParent;
  }
  sortedArray = ['name', 'date_created', 'employee_number', 'name', 'registration_date'];
  rowData = [];

  refresh(params: IHeaderParams) {
    return false;
  }
  /**
   * Export Users List via calling the End Point.
   * You'll need to user (WindowService) to save the file via "SaveAs" library with specific name and Excel extention.
   */
  exportUsersList() {
    this.usersManagementService.exportUsersList().subscribe((res: any) => {
      const fileName = this.translate.instant(this.accessTranslation + '.title');
      WindowService.exportExcelFile(res, fileName);
    });
  }

  /**
   * Export Users Template List via calling the End Point.
   * You'll need to user (WindowService) to save the file via "SaveAs" library with specific name and Excel extention.
   */
  exportUsersTemplate() {
    this.usersManagementService.exportUsersTemplate().subscribe((res: any) => {
      const fileName = this.translate.instant(this.accessTranslation + '.users-template');
      WindowService.exportExcelFile(res, fileName);
    });
  }

  /**
   * Import Users Template List via calling the End Point after transform the file data into FormData.
   */
  importUsersTemplate(event: Event) {
    const templateFile = (event.target as HTMLInputElement).files[0];
    const formData: FormData = new FormData();
    formData.append('file', templateFile, templateFile.name);
    const _self = this;
    this.usersManagementService.importUsersTemplate(formData).subscribe({
      next: () => {
        _self.componentParent.gridReady();
      },
      error: err => {
        const excelErrors = err.error[0];
        _self.componentParent.gridReady();

        if (err.status === 422)
          _self.dialog.openDialog(ShowExcelServerErrorDialogComponent, {
            width: excelErrors ? '600px' : '400px',
            height: excelErrors ? '500px' : '250px',
            panelClass: 'custom-dialog-container',
            data: { excelErrors, message: err.error.message },
          });
      },
    });
  }

  resetInput() {
    // This is for choose the same file twice without any problems😊.
    this.InputVar.nativeElement.value = '';
  }

  printUsersList() {}
}
