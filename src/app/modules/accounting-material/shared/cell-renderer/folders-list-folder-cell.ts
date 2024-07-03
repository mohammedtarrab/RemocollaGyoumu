import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
/** Cell for viewing Folder icon as Linked and Unlinked with Chat discussions */

@Component({
  template: `
    <button class="btn" [ngClass]="cell.value?.length > 0 ? 'linked' : 'unlinked'">
      <mat-icon svgIcon="folder_icon"></mat-icon>
    </button>
  `,
  styles: [
    `
      .btn {
        padding: 0.2rem 0.3rem;
        border-radius: 5px;
      }
      .linked {
        background: var(--primaryColor);
        border: solid 1px var(--primaryColor);
        color: var(--primaryColor);
      }
      .unlinked {
        border: none;
      }
    `,
  ],
})
export class FoldersListFolderCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;

  constructor() {}

  ngOnInit(): void {}

  linkWithFolder() {
    // this.dialog
    //   .openDialog(FlagsDialogComponent, {
    //     height: '40vh',
    //     width: '20vw',
    //     data: this.cell,
    //   })
    //   .subscribe(transactionsStatus => {
    //   });
  }

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
}
