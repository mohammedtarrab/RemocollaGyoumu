import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
/** Shared Family Name Katakana, Family Name Kanji cell */

@Component({
  selector: 'app-name-japan-cell',
  template: `
    <div>
      <div class="grid-container-name">
        <div class="furigana f-end">
          {{ (cell.data.familyNameKatakana || '') + ' ' + (cell.data.nameKatakana || '') }}
        </div>
        <div class="mat-display-1 f-end">
          {{ (cell.data.familyNameKanji || '') + ' ' + (cell.data.nameKanji || '') }}
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .grid-container-name {
        .f-end {
          display: flex;
          word-break: break-all;
        }
        .furigana {
          font-size: 10px;
          word-break: break-all;
          align-items: flex-end;
        }
        :not(.furigana) {
          color: var(--accentColor);
        }
      }
    `,
  ],
})
export class NameJapanCellComponent implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;

  constructor() {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }
}
