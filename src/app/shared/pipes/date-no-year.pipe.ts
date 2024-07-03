import { Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
/** For viewing the date without year just the month and day with translate. */
@Pipe({
  name: 'dateNoYear',
})
export class DateNoYearPipe implements PipeTransform {
  constructor(private translate: TranslateService) {}

  transform(value: string, currentLang?: string) {
    if (!value) return '';
    const date = new Date(value);
    if (this.translate.currentLang === 'en') return date.getUTCMonth() + 1 + '/' + date.getDate();
    let showDate =
      date.getUTCMonth() +
      1 +
      this.translate.instant('years.month') +
      date.getDate() +
      this.translate.instant('years.day');

    return showDate;
  }
}
