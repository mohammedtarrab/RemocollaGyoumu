import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
/**
 * Custom cell renderer component for editing salary details in Ag-Grid.
 */
@Component({
  selector: 'm8-edit-salary-cell',
  template: `
    <div class="action-editing">
      <button mat-stroked-button (click)="edit()" color="yellow" class="edit-row-icon-cell">
        <mat-icon svgIcon="edit_list"></mat-icon>
      </button>
    </div>
  `,
  styles: [
    `
      .action-editing {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: flex-end;
        padding-right: 5px;

        img {
          border-radius: 6px;
          width: 30px;
          height: 30px;
          margin: 0.5rem 0px;
          padding: 5px;
          display: flex;
          cursor: pointer;
          justify-content: center;
          &.show-save {
            border: 1px solid var(--statusGreen);
          }
          &.show-cancel {
            border: 1px solid var(--primaryColor);
          }
          &.show-edit {
            border: solid 1px #ceb35e;
          }
        }
      }
      .edit-row-icon-cell {
        opacity: 0;
        cursor: pointer;
      }
    `,
  ],
})
export class SalaryEditCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  /**
   * Refreshes the cell renderer.
   * @param {ICellRendererParams} params Cell renderer parameters.
   * @returns {boolean} Returns true to indicate a successful refresh.
   */
  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }

  /**
   * Navigates to the appropriate page for editing or filling in salary details.
   */
  edit() {
    let pageName = 'fill-in';
    if (this.cell.data?.felidBefore) pageName = 'edit';
    this.router.navigate([`salary-details/${this.cell?.data?.id}/${pageName}`], { relativeTo: this.route });
  }
}
