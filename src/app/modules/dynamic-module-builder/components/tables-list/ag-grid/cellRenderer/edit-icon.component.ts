import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'm39-edit-salary-cell',
  template: `
    <div class="action-editing">
      <button mat-stroked-button (click)="edit()" color="yellow" class="edit-row-icon-cell">
        <mat-icon svgIcon="edit_list"></mat-icon>
      </button>
    </div>
  `,
  styles: [``],
})
export class TableEditCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;
  constructor(private router: Router, private route: ActivatedRoute) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
    //  (this.cell);
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
  edit() {
    let pageName = 'fill-in';
    if (this.cell.data?.felidBefore) {
      pageName = 'edit';
    }
    // this.router.navigate([`salary-details/${this.cell?.data?.id}/${pageName}`], { relativeTo: this.route });
  }
}
