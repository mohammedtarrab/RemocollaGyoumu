import { ChangeDetectorRef, Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { AbstractControl, FormControl, UntypedFormGroup } from '@angular/forms';
import { MatSelectChange } from '@angular/material/select';
import { Subscription, switchMap } from 'rxjs';
import { EmployeePersonalService } from 'src/app/modules/employee-profile-management/components/employee-personal-details/employee-personal.service';

/**
 * Angular component representing an address form.
 */
@Component({
  selector: 'app-address',
  templateUrl: './address.component.html',
  styleUrls: ['./address.component.scss'],
})
export class AddressComponent implements OnInit, OnChanges, OnDestroy {
  /** Input property for the address form. */
  @Input() addressForm: any;

  /** Input property to toggle the display of the landline. */
  @Input() landlineShow = false;

  /** Input property for the prefectures. */
  @Input('prefectures') prefectures$;

  /** Observable for cities data. */
  cities$;

  /** Flag indicating whether data is loading. */
  loader: boolean = false;

  /** Subscription for handling city changes. */
  sub: Subscription;

  constructor(
    private personalService: EmployeePersonalService,
    private cdk: ChangeDetectorRef
  ) {}

  ngOnInit() {
    if (this.addressForm.value.prefecture)
      this.personalService.getCities(this.addressForm.value.prefecture).subscribe(res => {
        this.cities$ = res.data;
      });
    this.addressForm?.setValidators(this.conditionalValidation());
    this.cdk.detectChanges();
  }

  ngOnChanges(changes: SimpleChanges): void {
    /** When prefecture change get the cities again */
    this.sub = this.addressForm
      .get('prefecture')
      .valueChanges.pipe(switchMap((prefecture: string) => this.personalService.getCities(prefecture)))
      .subscribe({
        next: res => {
          this.cities$ = res.data;
        },
        error: error => {},
      });
  }

  /**
   * Handles the search functionality to fetch address details based on the zip code.
   */
  search() {
    this.loader = true;
    if (this.addressForm.get('zip_code').valid)
      this.personalService.getAddress(this.addressForm.value.zip_code).subscribe({
        next: res => {
          this.loader = false;
          if (res.data.length > 0) {
            this.addressForm.patchValue({
              prefecture: res.data[0]?.prefecture,
              city: res.data[0]?.city,
              town_building_number: res.data[0]?.town_building_number,
            });
            this.cities$ = res.cities;
          } else {
            this.addressForm.patchValue({ id: null, prefecture: null, city: null, town_building_number: null });
          }
        },
        error: err => {
          this.loader = false;
        },
      });
  }

  /**
   * Handles the selection change event for the city dropdown and fetches cities based on the selected prefecture.
   * @param {MatSelectChange} event - The MatSelectChange event object.
   */
  getCities(event: MatSelectChange) {
    this.personalService.getCities(event.value).subscribe(res => {
      this.cities$ = res.data;
    });
  }

  /**
   * Retrieves the form control for a specified field.
   * @param {string} field - The name of the form control field.
   */
  getControl(field: string): any {
    return this.addressForm.get(field);
  }

  /**
   * Defines a conditional validation function for the form group, handling validation logic based on field values.
   * @returns {(formGroup: UntypedFormGroup) => {required: true} | null} - The validation function for the form group.
   */
  conditionalValidation(): (formGroup: UntypedFormGroup) => { required: true } | null {
    return (formGroup: UntypedFormGroup) => {
      const control1 = formGroup.controls['zip_code'];
      const control2 = formGroup.controls['prefecture'];
      const control3 = formGroup.controls['city'];
      const control4 = formGroup.controls['town_building_number'];
      let zip_code = +(control1.value === null || control1.value === undefined || control1.value === '');
      let prefecture = +!control2.value;
      let city = +!control3.value;
      let town_building_number = +(control4.value === null || control4.value === undefined || control4.value === '');
      let r = zip_code + prefecture + city + town_building_number;
      if (r == 0 || r == 4) {
        this.deleteError(control1);
        this.deleteError(control2);
        this.deleteError(control3);
        this.deleteError(control4);
        return null;
      }
      this.getControl('') as FormControl;
      if (zip_code) control1.setErrors({ invalid: true });
      if (!zip_code) {
        this.deleteError(control1);
      }
      if (prefecture) control2.setErrors({ invalid: true });
      if (!prefecture) this.deleteError(control2);
      if (city) control3.setErrors({ invalid: true });
      if (!city) this.deleteError(control3);
      if (town_building_number) control4.setErrors({ invalid: true });
      if (!town_building_number) {
        this.deleteError(control4);
      }
      formGroup.markAllAsTouched();
      return { required: true };
    };
  }

  /**
   * Deletes the 'invalid' error from the given form control if present.
   * @param {AbstractControl} control - The form control from which to delete the 'invalid' error.
   */
  deleteError(control: AbstractControl) {
    if (control.hasError('invalid')) {
      delete control.errors['invalid'];
      if (Object.keys(control.errors).length === 0) {
        control.setErrors(null);
      }
    }
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
