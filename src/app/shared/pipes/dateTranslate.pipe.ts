import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DateEdit } from 'src/app/modules/employee-profile-management/components/employee-personal-details/interfaces/date.interface';
/** This is for translating the full date (YYYY-MM-DD) */
@Injectable({ providedIn: 'root' })
@Pipe({
  name: 'dateTranslate',
})
export class DateTranslatePipe implements PipeTransform {
  constructor(private translate: TranslateService) {}
  transform(value: DateEdit | any, currentLang?: string, hideDay?: boolean, hideYearSign?: boolean) {
    if (typeof value === 'string') {
      const dateArr = value.split('-');
      let date = '';
      if (this.translate.currentLang === 'en') {
        date = dateArr[0] + this.translate.instant('years.year') + dateArr[1];
        if (!hideDay) {
          date = date + '-' + dateArr[2] + this.translate.instant('years.day');
        }
      } else {
        date = dateArr[0] + this.translate.instant('years.year') + dateArr[1] + this.translate.instant('years.month');
        if (!hideDay) {
          date = date + dateArr[2] + this.translate.instant('years.day');
        }
      }

      return date;
    }

    if (value && value.year) {
      if (currentLang === 'en') {
        if (value.week) {
          let date = `${value.year}/${value.month}/${value.week}`;
          return date;
        }
        if (value.day) {
          let date = value.year + '/' + value.month + '/' + value.day;
          return date;
        } else {
          let date = value.year + '/' + value.month;
          return date;
        }
      } else {
        let yearSign = '';
        if (!hideYearSign) {
          yearSign = this.translate.instant('years.' + value.year);
        }
        if (value.day) {
          let date;

          date =
            value.year +
            this.translate.instant('years.year') +
            yearSign +
            value.month +
            this.translate.instant('years.month') +
            value.day +
            this.translate.instant('years.day');
          return date;
        } else if (value.week) {
          let date;
          date =
            value.year +
            this.translate.instant('years.year') +
            value.month +
            this.translate.instant('years.month') +
            value.week +
            this.translate.instant('years.week');
          return date;
        } else {
          let date =
            value.year +
            this.translate.instant('years.year') +
            yearSign +
            value.month +
            this.translate.instant('years.month');
          return date;
        }
      }
    } else return null;
  }
  }
