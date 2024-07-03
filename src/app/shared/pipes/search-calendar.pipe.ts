import { Pipe, PipeTransform } from '@angular/core';
/** For Calendar module to search about employees calendars */
@Pipe({
  name: 'searchCalendar',
})
export class SearchCalendarPipe implements PipeTransform {
  transform(arr: any, search: string) {
    if (!search || !arr) return arr;
    return arr.filter(el => el.summary.toLowerCase().indexOf(search.toLowerCase()) >= 0);
  }
}
