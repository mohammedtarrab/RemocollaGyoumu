import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UntypedFormGroup, UntypedFormBuilder, Validators, AbstractControl } from '@angular/forms';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { availableRoutes } from 'src/app/core/constants/routes';
import { WindowService } from 'src/app/shared/services/window.service';
import { CustomersManagementService } from '../../services/customers-management.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { Agent } from '../../interfaces/agent.interface';
import { metaPaginate } from 'src/app/modules/accounts-management/interfaces/transaction.interface';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.scss'],
})
/**
 * this component is responsible for store shared properties and methods across the children components
 */
export class CustomerComponent implements OnInit {
  // customer id
  id: number = +this.route.snapshot.paramMap.get('id');
  customerData: any = {};
  accessTranslation = availableRoutes.customersManagement + '.' + availableRoutes.customersList;
  customerFormGroup: UntypedFormGroup;
  // the following code stores meta data and agents list data
  agents: { customerAgent: Agent[]; meta: metaPaginate };

  constructor(
    public route: ActivatedRoute,
    private fb: UntypedFormBuilder,
    public router: Router,
    public windowService: WindowService,
    private customersManagementService: CustomersManagementService,
    private dialogService: DialogService
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
    this.getPrefecture();
  }
  /**
   * this method is responsible for initialize form group
   */
  private initFormGroup() {
    this.customerFormGroup = this.fb.group({
      id: [null],
      categoryOne: [null],
      categoryTwo: [null],
      categoryThree: [null],
      categoryFour: [null],
      officeName: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 20)]],
      companyRepresentative: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 8)]],
      FAX: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 11)]],
      phoneNumber: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 15)]],
      address: this.fb.group({
        zip_code: [
          null,
          [
            WhiteSpaceValidator.noWhiteSpace,
            (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 50),
          ],
        ],
        prefecture: [null],
        city: [null],
        town_building_number: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 50)]],
        landline_number: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 15)]],
        type: [1],
      }),
      customerPaymentDetail: this.fb.group({
        id: [null],
        bankName: [
          null,
          [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 10), Validators.minLength(3)],
        ],
        branchName: [
          null,
          [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 10), Validators.minLength(2)],
        ],
        accountType: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 10)]],
        accountNumber: [
          null,
          [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 15), Validators.minLength(5)],
        ],
      }),
    });
  }
  /**
   * this method is responsible for updating form group
   * @param page - current page you want to filter on
   */
  updateFormGroup(page = 1) {
    if (this.route.snapshot.url[1]) {
      this.customersManagementService.getCustomerDetails(this.id, page).subscribe(res => {
        this.customerData = res.data?.customer;
        this.agents = { customerAgent: res.data?.customerAgent, meta: res.data?.meta };
        this.customerFormGroup.patchValue({
          ...this.customerData,
          ...this.customerData.customerDetails,
          ...this.customerData.customerDetails,
          address: { ...this.customerData.address, type: 1 },
        });
      });
    }
  }
  /**
   * this method is responsible for redirecting the user to edit widget
   */
  edit() {
    this.router.navigate(['edit'], {
      relativeTo: this.route,
    });
  }
  /**
   * this method is responsible for canceling update operation
   */
  cancel() {
    this.customerFormGroup.reset();
    this.customerFormGroup.patchValue({
      ...this.customerData,
      ...this.customerData.customerDetails,
      // the type is alway 1 so the backend can response with the addresses
      address: { ...this.customerData.address, type: 1 },
    });
  }
  /**
   * this method is responsible for deleting the customer by opening confirmation dialog
   */
  deleteCustomer() {
    this.dialogService
      .openDialog(DeleteDialogComponent, {
        width: '30vw',
        height: '30vh',
        data: {
          title: 'customer',
          nameToDelete: this.customerFormGroup.value.categoryFour,
          msg: 'delete-msg',
        },
      })
      .subscribe(data => {
        if (data) {
          this.customersManagementService.deleteCategory(this.id).subscribe({
            next: res => {
              this.back();
            },
          });
        }
      });
  }
  /**
   * this method is responsible for returning form group instance by passing its name
   * @param name - form group name
   */
  getFormGroup(name) {
    return this.customerFormGroup.get(name) as UntypedFormGroup;
  }
/**
 * this method is responsible for filling prefecture options
 */
  getPrefecture() {
    this.windowService.getPrefecture();
  }
  /**
   * this method is deprecated and it belongs to previous version
   */
  addCustomer() {
    this.customersManagementService.createCustomer(this.customerFormGroup.value).subscribe({
      next: ({ data }) => {
        this.customerFormGroup.patchValue(data['customer']);
        this.router.navigate([this.customerFormGroup.value.id, 'view'], { relativeTo: this.route });
      },
    });
  }
  /**
   * this method is responsible for updating customer data by calling API
   */
  updateCustomer() {
    this.customersManagementService.editCustomer(this.id, this.customerFormGroup.value).subscribe(({ data }) => {
      this.customerFormGroup.patchValue({ ...data['customer'] });
      this.customerData = data['customer'];
      this.router.navigate(['view'], { relativeTo: this.route });
    });
  }
  /**
   * this method is responsible for redirecting the user to the previous page
   */
  back() {
    this.router.navigate(['../../'], { relativeTo: this.route });
  }
}
