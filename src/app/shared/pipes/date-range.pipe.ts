import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { DateTranslatePipe } from './dateTranslate.pipe';
/** For showing a date range with translate. */
@Injectable({ providedIn: 'root' })
@Pipe({
  name: 'rangeDate',
})
export class RangeDatePipe implements PipeTransform {
  constructor(private translatePipe?: DateTranslatePipe) {}
  transform(value, lang) {
    if (!value?.from || !value?.to) return '';
    else return this.translatePipe.transform(value.from, lang) + ' ~ ' + this.translatePipe.transform(value.to, lang);
  }
}
