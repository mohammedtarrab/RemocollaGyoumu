import { Pipe, PipeTransform } from '@angular/core';
/** For viewing amount of money in yin shape */
@Pipe({
  name: 'yin',
})
export class YinPipe implements PipeTransform {
  transform(value: number | string): string {
    return new Intl.NumberFormat('ja-JP', {
      style: 'currency',
      currency: 'JPY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(+value);
  }
}
