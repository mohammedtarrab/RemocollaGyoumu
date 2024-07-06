import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { CompanyDetailsCardService } from '../../../../services/company-details-card.service';
import { Subscription } from 'rxjs';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WindowService } from 'src/app/shared/services/window.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-company-details-card-edit',
  templateUrl: './company-details-card-edit.component.html',
  styleUrls: ['./company-details-card-edit.component.scss'],
  providers: [DatePipe],
})
/**
 * this component is responsible for editing company details data
 */
export class CompanyDetailsCardEditComponent implements OnInit, OnDestroy {
  public accessTranslation = availableRoutes.companyDetailsManagement + '.' + availableRoutes.companyDetails;
  public companyDetailsForm: UntypedFormGroup;
  public date_of_establishment: UntypedFormGroup;
  public headquarters: UntypedFormGroup;
  // public timeout: any;
  public url: string;
  public sub: Subscription;
  public days = [];
  public months = [];
  readyToSave = true;

  @ViewChild('parent') parent: ElementRef;
  constructor(
    private companyDetailsCardService: CompanyDetailsCardService,
    private fb: UntypedFormBuilder,
    private datePipe: DatePipe,
    public windowService: WindowService
  ) {
    this.initFormGroup();
  }

  ngOnInit(): void {
    this.sub = this.updateGroup();
    this.daysArr();
    this.monthArr();
    this.windowService.getPrefecture();
  }
  /**
   * this method is responsible for upload the file by calling backend API
   * @param formData - the image data
   */
  uploadFile(formData) {
    return this.companyDetailsCardService.uploadFile(formData);
  }

  getFormGroup(name: string) {
    return this.companyDetailsForm.get(name) as UntypedFormGroup;
  }
  /**
   * this method is called when the user click on the select image button
   * @param e - image select event
   */
  onSelectImg(e) {
    const file = e.target.files;
    const formData = new FormData();
    formData.append('image', file[0]);
    this.uploadFile(formData).subscribe({
      next: res => {
        this.companyDetailsForm.get('logo').setValue(res.image);
        const reader = new FileReader();
        reader.readAsDataURL(file[0]);
        reader.onload = (e: any) => {
          this.url = e.target.result;
        };
      },
    });
  }
  /**
   * this method is responsible for cancel the edit operation
   */
  closeEditMode() {
    this.companyDetailsCardService.editMode.next(false);
  }
  /**
   * this method is responsible for updating the data by calling backend API
   */
  save() {
    this.companyDetailsCardService.addDetails(this.getAllValues).subscribe({
      next: res => {
        this.companyDetailsCardService.companyDetails.next(res.data);
        this.closeEditMode();
      },
    });
  }
  /**
   * this getter method is responsible for getting form group data including formatted company birthday
   */
  get getAllValues() {
    return {
      ...this.companyDetailsForm.value,
      companyBirthday: this.datePipe.transform(this.companyDetailsForm.value['companyBirthday'], 'yyyy-MM-dd'),
    };
  }

  private initFormGroup() {
    this.companyDetailsForm = this.fb.group({
      name: this.fb.control(null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]),
      name_katakana: this.fb.control(null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]),
      hp: this.fb.control(null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]),
      address: this.fb.group({
        id: [''],
        zip_code: ['', [WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.maxNotRequired]],
        prefecture: ['', []],
        city: ['', []],
        town_building_number: ['', [FieldLengthValidator.maxNotRequired, WhiteSpaceValidator.noWhiteSpace]],
        landline_number: [null, [WhiteSpaceValidator.noWhiteSpace]],
      }),
      job_title: this.fb.control(null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]),
      family_name: this.fb.control(null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]),
      first_name: this.fb.control(null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]),
      family_name_katakana: this.fb.control(null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]),
      first_name_katakana: this.fb.control(null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]),
      employee_count: this.fb.control(null),
      companyBirthday: ['', [Validators.required]],
      time_setting: this.fb.group({
        month_end_day: [null, [Validators.required]],
        year_end_month: [null, [Validators.required]],
      }),

      logo: this.fb.control(null),
    });
  }
  /**
   * this method is responsible for updating the form group on every companyDetails subject change by patching its data to the form
   */
  updateGroup() {
    return this.companyDetailsCardService.companyDetails.subscribe(res => {
      if (res) {
        this.companyDetailsForm.patchValue(res);
      }
    });
  }

  /**
   * this method is responsible for url validations
   */
  onInputUrl() {
    const httpRegex =
      /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*)$/;
    const url = this.companyDetailsForm?.get('hp');

    if (url.value && !httpRegex.test(url.value)) {
      url.setErrors({ urlInvalid: true });
    }
  }

  ngOnDestroy(): void {
    // the following code unsubscribe the companyDetails subject when the component destroy
    this.sub.unsubscribe();
  }
  /**
   * this method is responsible for scrolling to the bottom on every reload
   */
  scrollToBottom(): void {
    const parent = this.parent.nativeElement;
    parent.scrollTo({ top: parent.scrollHeight });
  }

  /**
   * this method is responsible for getting days array
   */
  private daysArr() {
    for (let i = 1; i <= 27; i++) {
      this.days.push(i);
    }
  }

  /**
   * this method is responsible for getting months array
   */
  private monthArr() {
    for (let i = 1; i <= 12; i++) {
      this.months.push(i);
    }
  }
}
