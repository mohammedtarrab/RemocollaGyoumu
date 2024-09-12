import {
  Component,
  OnInit,
  OnChanges,
  Input,
  Output,
  EventEmitter,
  OnDestroy,
  Injectable,
} from '@angular/core';
import { NativeDateAdapter, DateAdapter } from '@angular/material/core';
import { DatePipe } from '@angular/common';
import { registerLocaleData } from '@angular/common';
import localeJa from '@angular/common/locales/ja';
import { formatDate } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { AbstractControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import * as moment from 'moment';

registerLocaleData(localeJa);
/**
 * Custom date adapter to format dates based on the specified locale.
 */
@Injectable()
export class MyDateAdapter extends NativeDateAdapter {
  /**
   * Overrides the format method to provide custom date formatting.
   * @param date - The date to be formatted.
   * @param displayFormat - The format to display the date.
   * @returns The formatted date as a string.
   */
  override format(date: Date, displayFormat: any): string {
    const locale = this.locale;
    const isJapanese = locale === 'ja-JP';
    if (isJapanese) return formatDate(date, 'yyyy年M月d日', locale);
    return moment(date).format('DD/MM/YYYY');
  }
}
/**
 * Angular component representing a shared date picker in en-jp.
 */
@Component({
  selector: 'app-date-picker',
  templateUrl: './date-picker.component.html',
  styleUrls: ['./date-picker.component.scss'],
  providers: [{ provide: DateAdapter, useClass: MyDateAdapter }, DatePipe],
})
export class DatePickerComponent implements OnInit, OnDestroy, OnChanges {
  /**
   * Input: The form control for the date picker.
   */
  @Input('control') control;

  /**
   * Input: The name of the date picker.
   */
  @Input('name') name;

  /**
   * Input: Indicates whether the date picker is for a date range.
   */
  @Input('isRange') isRange = false;

  /**
   * Input: The form group containing the date picker.
   */
  @Input('formGroup') formGroup: UntypedFormGroup;

  /**
   * Input: Indicates whether the date picker is disabled.
   */
  @Input('disabled') disabled: boolean = false;

  /**
   * Input: The minimum allowed date for the date picker.
   */
  @Input('minDate') minDate = null;

  /**
   * Input: The maximum allowed date for the date picker.
   */
  @Input('maxDate') maxDate = null;

  /**
   * Input: Indicates whether the date picker is resettable.
   */
  @Input('resettable') resettable = false;

  /**
   * Output: Event emitted when the date is updated.
   */
  @Output('updatedDate') updatedDate = new EventEmitter<{ start: string; end: string }>();

  /**
   * Output: Event emitted when the date picker loses focus.
   */
  @Output('blur') blur = new EventEmitter<any>(null);

  /**
   * Output: Event emitted when the date picker is clicked.
   */
  @Output('clicked') clicked = new EventEmitter<any>(null);

  /**
   * Subscription to track changes in the end date for date range selection.
   */
  sub: Subscription;
  errors: boolean = false;

  constructor(
    private translate: TranslateService,
    private dateAdapter: DateAdapter<Date>,
    private datePipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.translate.onLangChange.subscribe(res => {
      this.dateAdapter.setLocale(res.lang == 'jp' ? 'ja-JP' : 'en-US');
    });

    if (localStorage.getItem('lang') == 'jp' || sessionStorage.getItem('lang') == 'jp')
      this.dateAdapter.setLocale('ja-JP');
    else if (localStorage.getItem('lang') == 'en' || sessionStorage.getItem('lang') == 'en')
      this.dateAdapter.setLocale('en-US');

    if (this.isRange) this.updateDate();
    this.subscribeToControlChanges();
  }
  // isDatePickerRangeInvalid(): boolean {
  //   const startControl = this.formGroup.get('datePickerRange.start');
  //   const endControl = this.formGroup.get('datePickerRange.end');
  //   // Check if the start date is filled but end date is not, or vice versa
  //   return (
  //     (startControl?.value && !endControl?.value) ||
  //     (!startControl?.value && endControl?.value) ||
  //     startControl?.invalid ||
  //     endControl?.invalid
  //   );
  // }

  // getInvalidControl() {
  //   const startControl = this.formGroup.get('datePickerRange.start');
  //   const endControl = this.formGroup.get('datePickerRange.end');

  //   if (startControl?.invalid && startControl?.touched) {
  //     return startControl;
  //   } else if (endControl?.invalid && endControl?.touched) {
  //     return endControl;
  //   }
  //   else if(startControl.value&&!endControl.value){
  //     return endControl
  //   }
  //   return null;
  // }

  /**
   * Updates the date range when the end date changes.
   */
  updateDate() {
    const date = this.formGroup.get('datePickerRange')
      ? this.formGroup.get('datePickerRange')
      : this.formGroup.get(this.control);
    this.sub = date.get('end').valueChanges.subscribe(endValue => {
      this.updatedDate.emit({
        start: this.datePipe.transform(date.value.start, 'yyyy-MM-dd'),
        end: this.datePipe.transform(endValue, 'yyyy-MM-dd'),
      });
    });
  }

  /**
   * Handles click events on the date picker.
   */
  onClick() {
    this.clicked.emit();
  }

  /**
   * Resets the form group associated with the date picker.
   */
  resetFormGroup() {
    this.formGroup.get('datePickerRange').reset();
  }
  ngOnChanges(): void {
    if (this.isRange) this.subscribeToControlChanges();
  }

  subscribeToControlChanges(): void {
    this.sub = this.formGroup?.valueChanges.subscribe(value => {
      const start = value.datePickerRange?.start;
      const end = value.datePickerRange?.end;
      const datePickerRangeGroup = this.formGroup.get('datePickerRange') as UntypedFormGroup;

      if (start && !end) {
        this.errors = true;
        datePickerRangeGroup.setErrors({ invalidRange: true });
        datePickerRangeGroup.get('start').setErrors({ invalidRange: true });
        datePickerRangeGroup.get('end').setErrors({ invalidRange: true });
      } else {
        this.errors = false
        if (datePickerRangeGroup.hasError('invalidRange')) {
          datePickerRangeGroup.setErrors(null);
        }
        if (datePickerRangeGroup.get('start').hasError('invalidRange')) {
          datePickerRangeGroup.get('start').setErrors(null);
        }
        if (datePickerRangeGroup.get('end').hasError('invalidRange')) {
          datePickerRangeGroup.get('end').setErrors(null);
        }
      }
    });
  }

  ngOnDestroy(): void {
    if (this.isRange) this.sub.unsubscribe();
  }
}
