import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
  AbstractControl,
  FormArray,
  FormControl,
} from '@angular/forms';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { TranslateService } from '@ngx-translate/core';
import { SalesManagementService } from '../../services/sales-management.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import * as moment from 'moment';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-sale',
  templateUrl: './sale.component.html',
  styleUrls: ['./sale.component.scss'],
})
/**
 * this component is responsible for storing all shared properties and methods between the (add,edit) sale and all the children components inherit this methods by dependency injection
 */
export class SaleComponent implements OnInit, OnDestroy {
  // the id of the sale
  id: number = +this.route.snapshot.paramMap.get('id');
  // the status of the sale
  status = this.fb.control(1);
  // the data of the sale from the backend
  data: any = {};
  accessTranslation = availableRoutes.salesManagement + '.' + availableRoutes.salesList;
  saleFormGroup: UntypedFormGroup;
  sub$: Subscription;
  sub1$: Subscription;

  constructor(
    private route: ActivatedRoute,
    private fb: UntypedFormBuilder,
    public translate: TranslateService,
    private router: Router,
    public salesManagementService: SalesManagementService,
    public dialog: DialogService
  ) {
  }
  
  ngOnInit(): void {
    this.initFormGroup();
    this.status.valueChanges.subscribe({
      next: value => {
        if (value == null) {
          this.saleFormGroup.removeControl('saleRejected');
          this.saleFormGroup.removeControl('saleAccepted');
        }
        if (value == 2) {
          this.saleFormGroup?.addControl('saleAccepted', this.saleAccepted);
          this.saleFormGroup.removeControl('saleRejected');
          if (this.route.snapshot.routeConfig['children'][0].redirectTo == 'add') {
            this.salesManagementService.getDefaultConstructionNumber()?.subscribe(res => {
              this.saleFormGroup.get('saleAccepted')?.patchValue(res, { emitEvent: false });
            });
          }
        } else if (value == 3) {
          this.saleFormGroup.addControl('saleRejected', this.saleRejected);
          this.saleFormGroup.removeControl('saleAccepted');
        }
      },
    });
    this.fetchDataAndUpdateFormGroup();
  }
  /**
   * this method is called when the user click back button to redirect him to the previous page
   */
  back() {
    this.router.navigate(['../../'], { relativeTo: this.route });
  }

  private initFormGroup() {
    this.saleFormGroup = this.fb.group({
      status: [1],
      id: [null],
      saleProposal: this.fb.group({
        saleName: [
          null,
          [
            Validators.required,
            WhiteSpaceValidator.noWhiteSpace,
            (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
          ],
        ],
        customer: [null, [Validators.required]],
        categoryOne: [null],
        categoryTwo: [null],
        categoryThree: [null],
        categoryFour: [null],
        contractType: [1, [Validators.required]],
        businessCategory: [1, [Validators.required]],
        field: [1, [Validators.required]],
        businessDetails: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 50)]],
        bidDate: ['', [Validators.required]],
      }),
    });
  }

  /**
   * this method is responsible for formatting the date into (year-month-day) format and if the date wasn't true return false to hide it from html
   * @param date - the date you want to format
   */
  getDate(date) {
    if (date) return moment(date).format('yyyy-MM-DD');
    return false;
  }

  /**
   * this getter is responsible for getting sale rejected form group
   */
  get saleRejected(): UntypedFormGroup {
    return this.fb.group({
      companyName: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 20)]],
      rejectedAmount: [null, [Validators.max(1000000000), Validators.min(1), NumberValidator.onlyNumbers]],
      comment: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100)]],
    });
  }

  /**
   * this getter is responsible for getting sale accepted form group
   */
  get saleAccepted(): UntypedFormGroup {
    return this.fb.group({
      companyAge: [
        null,
        [
          Validators.required,
          NumberValidator.onlyNumbers,
          (control: AbstractControl) => FieldLengthValidator.equalChar(control, 2),
        ],
      ],
      serialNumber: [
        null,
        [
          Validators.required,
          NumberValidator.onlyNumbers,
          (control: AbstractControl) => FieldLengthValidator.equalChar(control, 3),
        ],
      ],
      paymentCalculation: [null],
      businessKeywords: this.fb.array([]),
      contractCode: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 25)]],
      designSheetCode: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 25)]],
      contractDetails: this.fb.array([]),
      agents: this.fb.array([]),
      payments: this.fb.array([]),
      businessKeywordsDelete: [[]],
      teamMembers: [[]],
    });
  }

  /**
   * this method is responsible for updating sale accepted form arrays when the data is received from the backend
   * @param sale - contains the sale details
   */
  updateSaleAcceptedArray(sale) {
    this.updateBusinessKeywordsArray(sale);
    this.updateContractDetailsArray(sale);
    this.updateAgentsArray(sale);
    this.updatePaymentsArray(sale);
  }

  /**
   * this method is responsible for updating contract details array when the backend data is received
   * @param sale - contains the sale details
   */
  updateContractDetailsArray(sale) {
    (this.saleFormGroup.get('saleAccepted').get('contractDetails') as FormArray).clear();
    sale.saleAccepted['contractDetails'].forEach(formGroupValue => {
      const newFormGroup = this.salesManagementService.buildContractDetailsFormGroup();
      newFormGroup.patchValue(formGroupValue);
      (this.saleFormGroup.get('saleAccepted').get('contractDetails') as FormArray).push(newFormGroup);
    });
  }

  /**
   * this method is responsible for updating business keywords array when the backend data is received
   * @param sale - contains the sale details
   */
  updateBusinessKeywordsArray(sale) {
    (this.saleFormGroup.get('saleAccepted').get('businessKeywords') as FormArray).clear();
    sale.saleAccepted['businessKeywords'].forEach(formGroupValue => {
      const newFormGroup = this.salesManagementService.buildBusinessKeywordFormGroup();
      newFormGroup.patchValue(formGroupValue);
      (this.saleFormGroup.get('saleAccepted').get('businessKeywords') as FormArray).push(newFormGroup);
    });
  }

  /**
   * this method is responsible for updating agents array array when the backend data is received
   * @param sale - contains the sale details
   */
  updateAgentsArray(sale) {
    (this.saleFormGroup.get('saleAccepted').get('agents') as FormArray).clear();
    sale.saleAccepted['agents'].forEach(formGroupValue => {
      const newFormGroup = this.salesManagementService.buildAgentFormGroup();
      newFormGroup.patchValue(formGroupValue);
      (this.saleFormGroup.get('saleAccepted').get('agents') as FormArray).push(newFormGroup);
    });
  }

  /**
   * this method is responsible for updating payments array when the backend data is received
   * @param sale - contains the sale details
   */
  updatePaymentsArray(sale) {
    (this.saleFormGroup.get('saleAccepted').get('payments') as FormArray).clear();
    sale.saleAccepted['payments'].forEach(formGroupValue => {
      const newFormGroup = this.salesManagementService.buildPaymentFormGroup();
      newFormGroup.patchValue(formGroupValue);
      (this.saleFormGroup.get('saleAccepted').get('payments') as FormArray).push(newFormGroup);
    });
  }

  /**
   * this method is responsible for updating form group based on sale status, and get the basic ((Sale details page)).
   */
  fetchDataAndUpdateFormGroup() {
    if (this.route.snapshot.url[1]) {
      this.salesManagementService.getSaleDetails(this.id).subscribe(sale => {
        this.data = { ...sale };
        this.status.setValue(+sale.status);
        // if sale status is equal to 2 or 4 that means the status is either accepted or closed
        if (sale.status == 2 || sale.status == 4) {
          this.saleFormGroup.addControl('saleAccepted', this.saleAccepted);
          this.updateSaleAcceptedArray(sale);
          // if sale status is equal to 3 that means the status is rejected
        } else if (sale.status == 3) this.saleFormGroup.addControl('saleRejected', this.saleRejected);
        this.saleFormGroup.patchValue({ ...sale });
      });
    }
  }

  /**
   * this method is responsible for redirecting the user to the view page to view all sale details
   * @param id - sale id
   */
  viewMode(id) {
    this.router.navigate([id, 'view'], { relativeTo: this.route });
  }

  /**
   * this method is responsible for checking the status of the sale and return the name of the status
   */
  checkStatus() {
    return +this.saleFormGroup.value.status == 1
      ? 'proposal'
      : +this.saleFormGroup.value.status == 2
        ? 'accepted'
        : +this.saleFormGroup.value.status == 3
          ? 'rejected'
          : +this.saleFormGroup.value.status == 4
            ? 'closed'
            : '';
  }

  ngOnDestroy() {
    this.sub$?.unsubscribe();
  }
}
