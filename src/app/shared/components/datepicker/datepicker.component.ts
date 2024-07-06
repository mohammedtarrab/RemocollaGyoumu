import { Component, Input, OnDestroy, OnInit, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { sharedTranslation } from '../../constants/translation';
import { CustomDate } from './datepicker.interface';
import { TranslateService } from '@ngx-translate/core';
import { DEMO_WEEK, IS_DEMO_MODE } from '../../constants/demo-date.constant';
/**
 * Angular component representing a date picker.
 */
@Component({
  selector: 'app-datepicker',
  templateUrl: './datepicker.component.html',
  styleUrls: ['./datepicker.component.scss'],
})
export class DatepickerComponent implements OnInit, OnDestroy, OnChanges {
  /**
   * Input: Indicates whether the year is required.
   */
  @Input() isRequired: boolean = false;

  /**
   * Input: Indicates whether the month should be displayed.
   */
  @Input() month: boolean = true;

  /**
   * Input: Indicates whether the day should be displayed.
   */
  @Input() day: boolean = true;

  /**
   * Input: Time settings for the date picker.
   */
  @Input() timeSettings;

  /**
   * Input: Indicates whether the week should be displayed.
   */
  @Input() week: boolean = false;

  /**
   * Input: Indicates whether labels should be displayed.
   */
  @Input() withLabels: boolean = false;

  /**
   * Input: Indicates whether the date picker should have full width.
   */
  @Input() fullWidth: boolean = false;

  /**
   * Input: The initial date query for the date picker.
   */
  @Input() dateQuery: CustomDate;

  /**
   * Input: Indicates whether to subtract a month when handling changes.
   */
  @Input() subtractMonth: boolean = true;

  /**
   * Input: Indicates whether to use an external week range.
   */
  @Input() externalWeekRange: boolean = false;

  /**
   * Input: The first date for the date picker.
   */
  @Input() firstDate: Date;

  /**
   * Input: The last date for the date picker.
   */
  @Input() lastDate: Date;

  /**
   * Input: The week number for the date picker.
   */
  @Input() weekNumber: number;

  /**
   * Input: Update date only without emitting the new date event.
   */
  @Input() updateDateOnly: any;

  /**
   * Input: The outer years for the date picker.
   */
  @Input() outerYears: number[];

  /**
   * Output: Event emitted when a new date is selected.
   */
  @Output() newDate = new EventEmitter<CustomDate>();

  /**
   * The translation key for the date picker.
   */
  public accessTranslation = sharedTranslation.datePicker + '.';

  /**
   * Array containing the available years for the date picker.
   */
  public years: number[] = [];

  /**
   * Array containing the available months for the date picker.
   */
  public months: number[] = [];

  /**
   * Array containing the available days for the date picker.
   */
  public days: number[] = [];

  /**
   * Array containing the available weeks for the date picker.
   */
  public weeks = [];

  /**
   * Subscription for date changes.
   */
  private dateSubscription: Subscription;

  /**
   * Subscription for date changes (month).
   */
  private dateSubscription2: Subscription;

  /**
   * Subscription for date changes (day).
   */
  private dateSubscription3: Subscription;

  /**
   * Subscription for date changes (week).
   */
  private dateSubscription4: Subscription;

  /**
   * Form group for handling date values.
   */
  public dateGroup: UntypedFormGroup;

  /**
   * The current selected date.
   */
  public date: Date;

  constructor(public translate: TranslateService) {
    this.dateGroup = new UntypedFormGroup({
      year: new UntypedFormControl(null),
      month: new UntypedFormControl(null),
      day: new UntypedFormControl(null),
      week: new UntypedFormControl(null),
    });
  }

  /**
   * Initializes the date picker and sets up necessary subscriptions.
   */
  ngOnInit(): void {
    this.initializeDatePicker();
    this.newDate.emit(this.dateGroup.value);
    if (this.isRequired) {
      this.dateGroup.get(`year`).addValidators([Validators.required]);
      this.dateGroup.get(`month`).addValidators([Validators.required]);
    }
  }

  /**
   * Initializes the date picker with default values.
   */
  initializeDatePicker() {
    for (let i = 2025; i >= 2000; i--) this.years.push(i);
    for (let i = 1; i <= 12; i++) this.months.push(i);
    this.onFormChanges();
  }

  /**
   * Handles changes in various input properties and updates the date picker accordingly.
   * @param changes - The changes in input properties.
   */
  ngOnChanges(changes: SimpleChanges): void {
    // Check if 'updateDateOnly' has changed (excluding the first change)
    if (!changes['updateDateOnly']?.isFirstChange()) {
      // If so, update the 'dateGroup' value without emitting an event
      if (changes['updateDateOnly']?.currentValue)
        this.dateGroup.patchValue(changes['updateDateOnly']?.currentValue, { emitEvent: false });
    }

    // Check if 'dateQuery' has changed
    if (changes['dateQuery']?.currentValue) {
      // Update the date values and 'week' control in 'dateGroup' without emitting an event
      this.handleChange(changes['dateQuery'].currentValue);
      this.dateGroup.patchValue(changes['dateQuery'].currentValue, { emitEvent: false });

      // Fill the weeks based on the updated 'dateQuery'
      this.fillWeek(changes['dateQuery'].currentValue);

      // Set the 'week' control to a demo value if in demo mode
      if (IS_DEMO_MODE) this.dateGroup.get('week').setValue(DEMO_WEEK, { emitEvent: false });
    }

    // Check if 'outerYears' has changed
    if (changes['outerYears']?.currentValue)
      // Update the 'years' array with the new value
      this.years = changes['outerYears']?.currentValue;

    // Check if 'firstDate' has changed
    if (changes['firstDate']?.currentValue) {
      // Set the 'week' control to 1 without emitting an event
      this.dateGroup.get('week').setValue(1, { emitEvent: false });

      // Fill the weeks based on 'dateGroup' values and the provided 'firstDate' and 'lastDate'
      this.fillWeek(
        { year: this.dateGroup.value.month, month: this.dateGroup.value.month, week: 1 },
        changes['firstDate']?.currentValue,
        changes['lastDate']?.currentValue
      );
    }

    // Check if 'weekNumber' has changed
    if (changes['weekNumber']?.currentValue)
      // Update the 'week' control with the new value without emitting an event
      this.dateGroup.patchValue({ week: +changes['weekNumber']?.currentValue }, { emitEvent: false });
  }

  /**
   * Fills the weeks array based on the provided value and date range.
   * @param val - The value indicating the current selection.
   * @param firstDate - The first date in the range.
   * @param lastDate - The last date in the range.
   */
  fillWeek(val, firstDate?: any, lastDate?: any) {
    if (this.week && val) {
      // If in week mode and valid date information is provided
      this.weeks = []; // Clear the existing weeks array

      let startDate: Date;
      let endDate: Date;

      if (!this.externalWeekRange) {
        // If not using an external week range
        // Validate the end date
        const year = val.year;
        const month = val.month;
        const monthEndDay = this.timeSettings?.month_end_day;

        // Get the actual last day of the month
        const actualLastDay = new Date(year, month, 0).getDate();

        // Use the minimum of the provided month_end_day and the actual last day of the month
        const validEndDay = Math.min(monthEndDay, actualLastDay);

        // Create the end date
        endDate = new Date(year, month - 1, validEndDay);

        // Calculate the start date as the same day of the next month
        startDate = new Date(endDate.getFullYear(), endDate.getMonth(), 1);
        // startDate.setMonth(startDate.getMonth() + 1);

        // // Adjust the start date to handle overflow
        // const nextMonthActualLastDay = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0).getDate();
        // if (validEndDay > nextMonthActualLastDay) {
        //   startDate.setDate(nextMonthActualLastDay);
        // } else {
        //   startDate.setDate(validEndDay);
        // }

        // Adjust to the beginning of the month
      } else {
        // If using an external week range, use the provided firstDate and lastDate
        endDate = new Date(lastDate);
        startDate = new Date(firstDate);
      }

      // Calculate the difference in days between start and end dates
      const datesDiff = Math.floor(
        (Date.UTC(endDate.getFullYear(), endDate.getMonth(), endDate.getDate()) -
          Date.UTC(startDate.getFullYear(), startDate.getMonth(), startDate.getDate())) /
          (1000 * 60 * 60 * 24)
      );

      // Calculate the number of weeks needed
      const weeksCount = Math.ceil((datesDiff + 1) / 7);

      // Generate weeks based on the start and end dates
      for (let i = 0; i < weeksCount; i++) {
        let startWeek = new Date(startDate);
        startWeek.setDate(startWeek.getDate() + i * 7);
        let endWeek = new Date(startWeek);
        endWeek.setDate(endWeek.getDate() + 6);

        // Adjust the endWeek if it exceeds the provided endDate
        if (endWeek > endDate) endWeek = new Date(endDate);

        // Add the generated week to the weeks array
        this.weeks.push({ start: startWeek, end: endWeek });
      }
    } else {
      // If not in week mode or valid date information is not provided, return
      return;
    }
  }

  /**
   * Handles changes in the selected date.
   * @param date - The selected date.
   */
  handleChange(date) {
    this.days = [];
    const daysNum = new Date(date.year, date.month, 0).getDate();
    for (let i = 1; i <= daysNum; i++) {
      this.days.push(i);
    }
  }

  /**
   * handles the subscriptions for form control changes.
   */
  onFormChanges(): void {
    // Subscription for changes in the 'year' form control
    this.dateSubscription = this.dateGroup.get('year').valueChanges.subscribe(val => {
      if (!this.week)
        // If not in week mode, handle changes for year, month, and day
        this.handleChanges({ year: val, month: this.dateGroup.value.month, day: this.dateGroup.value?.day });
      else {
        // If in week mode, handle changes for year, month, and set week to 1
        this.handleChange({ year: val, month: this.dateGroup.value.month, week: 1 });
        if (!this.externalWeekRange) this.fillWeek({ year: val, month: this.dateGroup.value.month, week: 1 });
        let date = new Date(`${val}-${this.dateGroup.value.month}`);
        this.dateGroup.get('week').setValue(1, { emitEvent: false });
        this.newDate.emit({ year: date.getFullYear(), month: date.getMonth() + 1, week: 1 });
      }
    });

    // Subscription for changes in the 'month' form control
    this.dateSubscription2 = this.dateGroup.get('month').valueChanges.subscribe(val => {
      if (!this.week)
        // If not in week mode, handle changes for year, month, and day
        this.handleChanges({ year: this.dateGroup.value.year, month: val, day: this.dateGroup.value?.day });
      else {
        // If in week mode, handle changes for year, month, and set week to 1
        this.handleChange({ year: this.dateGroup.value.year, month: val, week: 1 });
        if (!this.externalWeekRange) this.fillWeek({ year: this.dateGroup.value.year, month: val, week: 1 });
        let date = new Date(`${this.dateGroup.value.year}-${val}`);
        this.dateGroup.get('week').setValue(1, { emitEvent: false });
        this.newDate.emit({ year: date.getFullYear(), month: date.getMonth() + 1, week: 1 });
      }
    });

    // Subscription for changes in the 'day' form control
    this.dateSubscription3 = this.dateGroup.get('day').valueChanges.subscribe(val => {
      // Handle changes for year, month, and day
      this.handleChanges({ year: this.dateGroup.value.year, month: this.dateGroup.value.month, day: val });
    });

    // Subscription for changes in the 'week' form control
    this.dateSubscription4 = this.dateGroup.get('week').valueChanges.subscribe(val => {
      // Handle changes for year, month, and week
      this.handleChanges({ year: this.dateGroup.value.year, month: this.dateGroup.value.month, week: val });
      if (!this.externalWeekRange)
        this.fillWeek({ year: this.dateGroup.value.year, month: this.dateGroup.value.month, week: val });
    });
  }

  /**
   * Handles changes in the selected date and emits the new date event.
   * @param val - The selected date.
   */
  handleChanges(val) {
    // this.fillWeek(val);
    this.handleChange(val);
    if (!val.year || !val.month || !this.subtractMonth) {
      this.newDate.emit(val);
    } else {
      if (!val.day) {
        let date = new Date(`${val.year}-${val.month}`);
        if (!val.week) this.newDate.emit({ year: date.getFullYear(), month: date.getMonth() + 1 });
        else if (val.week) this.newDate.emit({ year: date.getFullYear(), month: date.getMonth() + 1, week: val.week });
      } else {
        let date = new Date(`${val.year}-${val.month}-${val.day}`);
        this.newDate.emit({ year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate() });
      }
    }
  }

  /**
   * Unsubscribes from all subscriptions to prevent memory leaks.
   */
  ngOnDestroy(): void {
    this.dateSubscription?.unsubscribe();
    this.dateSubscription2?.unsubscribe();
    this.dateSubscription3?.unsubscribe();
    this.dateSubscription4?.unsubscribe();
  }
}
