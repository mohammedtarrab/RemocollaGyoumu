import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { DateEdit } from 'src/app/modules/employee-profile-management/components/employee-personal-details/interfaces/date.interface';
/**
 * Component for handling date selection and displaying date form controls.
 */
@Component({
  selector: 'app-date-handler',
  templateUrl: './date-handler.component.html',
  styleUrls: ['./date-handler.component.scss'],
})
export class DateHandlerComponent implements OnInit, OnChanges {
  /**
   * Input: The UntypedFormGroup representing the date form controls.
   */
  @Input() dateForm: UntypedFormGroup;

  /**
   * Input: Determines whether day selection is enabled.
   */
  @Input() dayOn: boolean;

  /**
   * Input: Determines whether month selection is enabled.
   */
  @Input() monthOn: boolean = true;

  /**
   * Input: Specifies whether to reverse the year range (from the current year to 1930).
   */
  @Input() reverse: boolean;

  /**
   * Input: The date object to be displayed and used for initializing the form.
   */
  @Input('date') date: any;

  /**
   * Array containing available years for selection.
   */
  public years: number[] = [];

  /**
   * Array containing available months for selection.
   */
  public months: number[] = [];

  /**
   * Array containing available days for selection.
   */
  public days: number[] = [];

  /**
   * Holds the last selected date value for comparison.
   */
  public lastValue?: DateEdit;

  constructor() {
    const date = new Date();
    for (let i = date.getFullYear(); i >= 1930; i--) this.years.push(i);
    for (let i = 1; i <= 12; i++) this.months.push(i);
  }

  ngOnChanges(changes: any) {
    const date = new Date();
    if (changes['date']?.currentValue) this.years = [+this.date.from.split('-')[0], +this.date.to.split('-')[0]];
    if (changes['reverse']?.currentValue) {
      this.years = [];
      for (let i = 1930; i <= date.getFullYear(); i++) {
        this.years.push(i);
      }
    }
  }

  ngOnInit(): void {
    this.handleChange(this.dateForm?.value);
    this.dateForm?.valueChanges.subscribe(date => {
      if (date.year && date.month) {
        if (!this.lastValue) {
          this.days = [];
          this.handleChange(date);
        } else {
          if (this.lastValue.year !== date.year || this.lastValue.month !== date.month) {
            this.days = [];
            this.handleChange(date);
          }
        }
      }
    });
  }

  /**
   * Gets the form control for the specified field.
   * @param field - The field name for the form control.
   * @returns The form control for the specified field.
   */
  getControl(field: string) {
    return this.dateForm.get(field);
  }

  /**
   * Checks if any of the required form controls have errors.
   * @returns True if any of the required form controls have errors; otherwise, false.
   */
  checkRequired() {
    return (
      this.getControl('year')?.hasError('required') ||
      this.getControl('month')?.hasError('required') ||
      this.getControl('day')?.hasError('required')
    );
  }

  /**
   * Gets the first required form control that has an error and has been touched.
   * @returns The first required form control with an error and has been touched; otherwise, null.
   */
  getFirstRequired() {
    if (this.getControl('year')?.hasError('required') && this.getControl('year')?.touched)
      return this.getControl('year');
    if (this.getControl('month')?.hasError('required') && this.getControl('month')?.touched)
      return this.getControl('month');
    else if (this.getControl('day')?.hasError('required') && this.getControl('day')?.touched)
      return this.getControl('day');
    else return null;
  }

  /**
   * Handles changes in the selected date and updates the available days based on the month and year.
   * @param date - The selected date value.
   */
  handleChange(date: DateEdit) {
    if (date) {
      const daysNum = new Date(date.year, date.month, 0).getDate();
      for (let i = 1; i <= daysNum; i++) this.days.push(i);
    }
  }
}
