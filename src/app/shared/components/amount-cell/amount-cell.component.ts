import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { parse } from 'path';
/** Shared yen amount cell for viewing modes */

@Component({
  selector: 'app-amount-cell',
  template: ` <span>{{ params?.value ? '¥ ' + numberWithCommas(params?.value) : (0 | yin) }} </span> `,
  styles: [],
})
export class AmountCellComponent implements ICellRendererAngularComp {
  params: ICellRendererParams;
  constructor() {}

  agInit(params: ICellRendererParams<any, any>): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    this.params = params;
    return true;
  }
  numberWithCommas(str) {
    // Check if string contains decimal point
    if (typeof str !== 'string') {
      return str.toLocaleString();
    }

    const hasDecimal = str.includes('.');

    // Split the string into integer and decimal parts
    const [integerPart, decimalPart] = str.split('.');

    // Convert integer part to BigInt
    let integerBigInt = BigInt(integerPart);

    // Convert decimal part to BigInt if exists
    let decimalBigInt = decimalPart ? BigInt(decimalPart) : BigInt(0);

    // Combine integer and decimal parts
    let result = integerBigInt.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    // Add decimal part if exists
    if (hasDecimal) {
      result += '.' + decimalBigInt;
    }

    return result;
  }
}
