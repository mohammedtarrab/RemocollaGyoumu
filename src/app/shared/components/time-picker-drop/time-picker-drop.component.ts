import { Component, OnInit, Input, ViewChild, OnChanges, SimpleChanges, OnDestroy } from '@angular/core';
import { AbstractControl, UntypedFormBuilder, UntypedFormControl, Validators } from '@angular/forms';
import { MatAutocomplete } from '@angular/material/autocomplete';
import { Observable, Subscription } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
/**
 * Angular component for a dropdown time picker.
 */
@Component({
  selector: 'app-time-picker-drop',
  templateUrl: './time-picker-drop.component.html',
  styleUrls: ['./time-picker-drop.component.scss'],
})
export class TimePickerDropComponent implements OnInit, OnChanges, OnDestroy {
  @ViewChild('auto') autocomplete: MatAutocomplete;
  @Input() min: number;
  @Input() max: number;
  @Input() slot: number;
  @Input() valueControl: UntypedFormControl;
  @Input() endControl: AbstractControl;
  @Input() startControl: AbstractControl;
  @Input() v: any;
  @Input() fieldName: string;
  @Input() resetControl: boolean;
  @Input() fullWidth: boolean;
  @Input() disabled: boolean;
  @Input() range: boolean;
  @Input() withEqual: boolean;
  @Input() required = true;
  myControl: UntypedFormControl;
  lastSelected: string;
  inputSub: Subscription;
  options = [];
  filteredOptions: Observable<any>;
  last = '';
  sub1: Subscription;
  sub2: Subscription;
  constructor(fb: UntypedFormBuilder) {
    this.myControl = fb.control('', [Validators.required]);
  }

  private _filter(name: any) {
    if (typeof name === 'object') name = name.show;
    let regex =
      /^([0-9]|([0-5][0-9])|(:)|(:[0-5])|(:[0-5][0-9])|([0-4][0-9]:)|([0-4][0-9]:[0-5])|([0-4][0-9]:[0-5][0-9])|([0-9]:)|([0-4][0-9]:)|([0-9]:[0-5])|([0-9]:[0-5][0-9]))$/;
    if (regex.test(name)) {
      const filterValue = name;
      this.lastSelected = '';
      this.last = name;
      return this.options
        .filter(option => (<string>option.show).startsWith(+filterValue < 10 ? `0${filterValue}` : filterValue))
        .sort((a: any, b: any) => {
          return a.real - b.real;
        });
    } else {
      this.myControl.setValue(this.last, { emitEvent: false });
      return this.options
        .filter(option => (<string>option.show.toLowerCase()).startsWith(this.last))
        .sort((a: any, b: any) => {
          return a.real - b.real;
        });
    }
  }

  getCont() {
    return this.myControl as UntypedFormControl;
  }

  ngOnInit() {
    for (let i = this.min; i <= this.max; i += this.slot) {
      let show = this.getViewTimeFromFloat(i);
      if (i === this.valueControl.value) {
        this.myControl.setValue(show, { emitEvent: false });
        this.last = show;
        this.lastSelected = show;
      }
      this.options.push({ real: i, show: show });
    }

    this.filteredOptions = this.myControl?.valueChanges.pipe(
      startWith(''),
      map(value => {
        if (value === '') {
          this.last = '';
        }
        return value ? this._filter(value) : this.options.slice();
      })
    );
  }

  /**
   * Handles changes to input properties.
   * @param {SimpleChanges} changes - The changes to input properties.
   * @returns {void}
   */
  ngOnChanges(changes: SimpleChanges): void {
    /**
     * Check if 'v' property has changed and the current value is a number.
     */
    if (changes['v'] && typeof changes['v'].currentValue == 'number') {
      let x = this.getViewTimeFromFloat(changes['v'].currentValue);

      /**
       * Set the value of 'myControl' to the formatted time.
       */
      this.myControl.setValue(x, { emitEvent: false });

      /**
       * Update 'last' and 'lastSelected' with the formatted time.
       */
      this.last = x;
      this.lastSelected = x;
    }

    /**
     * Check if 'resetControl' property has changed and its current value is truthy.
     */
    if (changes['resetControl']?.currentValue) {
      /**
       * Remove 'Validators.required' from 'myControl'.
       */
      this.myControl?.removeValidators([Validators.required]);
    }

    /**
     * Check if 'required' property has changed and its current value is false.
     */
    if (changes['required']?.currentValue === false) {
      /**
       * Remove 'Validators.required' from 'myControl'.
       */
      this.myControl.removeValidators([Validators.required]);
    }

    /**
     * Check if 'valueControl' property has changed and its current value is truthy.
     */
    if (changes['valueControl'] && changes['valueControl'].currentValue) {
      /**
       * Subscribe to value changes in 'valueControl'.
       */
      this.valueControl.valueChanges.subscribe(v => {
        /**
         * If the value is falsy and not in range mode, reset 'myControl'.
         */
        if (v=== undefined && !this.range) this.myControl.reset('');

        /**
         * Asynchronously check and set errors in 'myControl' based on 'valueControl'.
         */
        setTimeout(() => {
          if (this.valueControl.hasError('invalidRange')) {
            this.myControl.setErrors({ invalidRange: true });
          }
        }, 0);
      });
    }

    /**
     * Check if 'startControl' property has changed and its current value is truthy.
     */
    if (changes['startControl'] && changes['startControl'].currentValue) {
      /**
       * Subscribe to value changes in 'startControl'.
       */
      this.sub1 = this.startControl.valueChanges.subscribe(v => {
        /**
         * Check if the value in 'startControl' is less than or equal to the value in 'valueControl'.
         */
        let check = this.withEqual ? v <= this.valueControl.value : v < this.valueControl.value;

        /**
         * If both 'startControl' and 'valueControl' are null, update validity without emitting events.
         */
        if (v === null && this.valueControl.value === null) {
          this.myControl.updateValueAndValidity({ emitEvent: false });
          this.valueControl.updateValueAndValidity({ emitEvent: false });

          /**
           * If in range mode and reset control is active, reset 'myControl' and clear errors.
           */
          if (this.range && this.resetControl) {
            this.myControl.reset(null);
            this.myControl.setErrors(null);
          }
        } else if (check) {
          /**
           * If the check passes, update validity without emitting events.
           */
          this.myControl.updateValueAndValidity({ emitEvent: false });
          this.valueControl.updateValueAndValidity({ emitEvent: false });
        } else {
          /**
           * If the check fails, handle errors based on conditions.
           */
          if (this.resetControl) {
            if (typeof this.valueControl.value !== 'number') {
              this.valueControl.setErrors({ required: true });
              this.myControl.setErrors({ required: true });
              this.myControl.markAsTouched();
            }
          } else {
            this.myControl.setErrors({ invalidRange: true });
          }
        }
      });
    }

    /**
     * Check if 'endControl' property has changed and its current value is truthy.
     */
    if (changes['endControl'] && changes['endControl'].currentValue) {
      /**
       * Subscribe to value changes in 'endControl'.
       */
      this.sub2 = this.endControl.valueChanges.subscribe(v => {
        /**
         * Check if the value in 'endControl' is greater than or equal to the value in 'valueControl'.
         */
        let check = this.withEqual ? v >= this.valueControl.value : v > this.valueControl.value;

        /**
         * If both 'endControl' and 'valueControl' are null, update validity without emitting events.
         */
        if (v === null && this.valueControl.value === null) {
          this.myControl.updateValueAndValidity({ emitEvent: false });
          this.valueControl.updateValueAndValidity({ emitEvent: false });

          /**
           * If in range mode and reset control is active, reset 'myControl' and clear errors.
           */
          if (this.range && this.resetControl) {
            this.myControl.reset(null);
            this.myControl.setErrors(null);
          }
        } else if (check || (v === null && this.valueControl.value === null)) {
          /**
           * If the check passes or both values are null, update validity without emitting events.
           */
          this.myControl.updateValueAndValidity({ emitEvent: false });
          this.valueControl.updateValueAndValidity({ emitEvent: false });
        } else {
          /**
           * If the check fails, handle errors based on conditions.
           */
          if (this.resetControl) {
            if (typeof this.valueControl.value !== 'number') {
              this.valueControl.setErrors({ required: true });
              this.myControl.setErrors({ required: true });
              this.myControl.markAsTouched();
            }
          } else {
            this.myControl.setErrors({ invalidRange: true });
          }
        }
      });
    }
  }

  /**
   * Checks if an option is selected.
   * @param {any} option - The option to check.
   * @returns {boolean} - True if the option is selected, false otherwise.
   */
  check(option: any): boolean {
    return this.valueControl.value == option.real;
  }

  /**
   * Displays the option name/label for the MatAutocomplete.
   * @param {any} user - The user to display.
   * @returns {string} - The displayed string.
   */
  displayFn(user): string {
    return user && user.show ? user.show : user;
  }

  /**
   * Converts a float value to a view time format.
   * @param {number} x - The float value to convert.
   * @returns {string} - The formatted time string.
   */
  getViewTimeFromFloat(x: number) {
    if (x >= 0) {
      let minute = x % 1;
      let hour = x.toString().split('.')[0];
      if (minute) {
        return `${+hour < 10 ? '0' + hour : hour}:${60 * minute}`;
      }
      return `${+hour < 10 ? '0' + hour : hour}:00`;
    } else {
      return '';
    }
  }

  /**
   * Handles the selection of an option from the dropdown.
   * @param {any} e - The event containing the selected option.
   */
  selectOption(e) {
    this.valueControl.setValue(e.option.value?.real);
    this.last = e.option.value?.show;
    this.lastSelected = e.option.value?.show;
  }

  /**
   * Handles user input and validates against available options.
   * @param {Event} e - The input event.
   */
  handle(e) {
    let flag = false;
    if (this.lastSelected !== '' && this.lastSelected !== undefined && !this.resetControl) {
      const hasErrors = this.myControl.hasError('invalidRange');
      this.myControl.setValue(this.lastSelected, { emitEvent: false });
      if (hasErrors) {
        this.myControl.setErrors({ invalidRange: true });
      }
      const hasReq = this.myControl.hasError('required');
      if (hasReq && this.range) this.myControl.setErrors({ required: true });
      return;
    }
    if (e.target.value == '') {
      return;
    }
    for (let i = 0; i < this.options.length; i++) {
      if (this.options[i]?.show?.includes(e.target.value)) {
        if (this.resetControl) this.myControl.setErrors(null);
        this.myControl.setValue(this.options[i].show, { emitEvent: false });
        this.lastSelected = this.options[i].show;
        this.valueControl.setValue(this.options[i].real);
        this.last = this.options[i].show;
        flag = true;
        break;
      }
    }
    if (!flag) {
      this.myControl.setErrors({ pattern: true });
      this.valueControl.setValue(null);
      this.valueControl.setErrors({ pattern: true });
      this.last = '';
      this.lastSelected = '';
    }
  }

  /**
   * Clears the selected value and resets errors.
   */
  clear() {
    const hasErrors = this.myControl.hasError('invalidRange');
    this.myControl.patchValue('');
    if (hasErrors) {
      this.myControl.setErrors({ invalidRange: true });
    }

    if (this.resetControl && this.range) {
      this.valueControl.reset();
      if (typeof this.startControl?.value != 'number' && typeof this.endControl?.value !== 'number')
        this.myControl.setErrors(null);
      else this.myControl.setErrors({ required: true });

      return;
    }
    if (this.resetControl) this.valueControl.reset();

    this.myControl.setErrors(null);
  }

  /**
   * Cleans up subscribtions when the component is destroyed.
   */
  ngOnDestroy(): void {
    this.inputSub?.unsubscribe();
    if (this.sub1) this.sub1.unsubscribe();
    if (this.sub2) this.sub2.unsubscribe();
  }
}
