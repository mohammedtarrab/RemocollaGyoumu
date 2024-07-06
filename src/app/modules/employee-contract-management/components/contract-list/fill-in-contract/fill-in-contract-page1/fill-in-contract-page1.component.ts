import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { take } from 'rxjs';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CompanyDepartmentService } from 'src/app/modules/company-details-management/services/company-department.service';
import { FillInContractService } from 'src/app/modules/employee-contract-management/services/fill-in-contract.service';
import { ViewContractService } from 'src/app/modules/employee-contract-management/services/view-contract.service';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { NumberValidator } from 'src/app/shared/validators/must-number';

@Component({
  selector: 'm3-fill-in-contract-page1',
  templateUrl: './fill-in-contract-page1.component.html',
  styleUrls: ['./fill-in-contract-page1.component.scss'],
})

/**
 * this component is responsible for fill-in the first page of the new contract.
 */
export class FillInContractPage1Component implements OnInit {
  private id: number = +this.route.snapshot.paramMap.get('id');
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractList;
  public departments = [];
  public jobTitles = [];
  private page2Url =
    'layout/' +
    availableRoutes.employeeContractManagement +
    '/' +
    availableRoutes.contractList +
    '/' +
    availableRoutes.fillInContract +
    '/' +
    availableRoutes.fillInContractPage2;
  public cancelUrl = 'layout/' + availableRoutes.employeeContractManagement;

  public fillInContractFormGroup: UntypedFormGroup;
  constructor(
    private fb: UntypedFormBuilder,
    private location: Location,
    private fillInContractService: FillInContractService,
    private route: ActivatedRoute,
    private router: Router,
    public viewContractService: ViewContractService,
    private companyDepartmentService: CompanyDepartmentService
  ) {
    this.initFormGroup();
  }

  ngOnInit(): void {
    this.updateData();
    this.checkPageData();
    this.getDepartments();
  }

  /**
   * this method is responsible for getting departments list backend data.
   */
  private getDepartments() {
    if (!this.fillInContractService.departments) {
      this.companyDepartmentService.getDepartments.subscribe(res => {
        this.fillInContractService.departments = res.data;
        this.departments = this.fillInContractService.departments;
      });
    } else {
      this.departments = this.fillInContractService.departments;
    }
  }

  /**
   * this method is responsible for checking page data if it is exist or not.
   */
  private checkPageData(): void {
    if (!this.viewContractService.contractData || this.id != this.viewContractService.contractID) {
      this.viewContractService.contractID = this.id;
      this.viewContractService.getContractData(+this.id).pipe(take(1)).subscribe();
    }
  }

  /**
   * this method is responsible for returning to previous page or to the list page.
   */
  public back(): void {
    this.fillInContractFormGroup.reset('');
    this.fillInContractService.fillInData = {};
    this.router.navigate([this.cancelUrl]);
  }

  /**
   * this method is responsible for redirecting the user to the next page.
   */
  public next(): void {
    this.fillInContractFormGroup.markAllAsTouched();
    if (this.fillInContractFormGroup.valid) {
      this.fillInContractService.contractId = this.id;
      this.fillInContractService.fillInData = this.getFormGroupValue;
      this.router.navigate([this.page2Url, this.id]);
    }
  }
  get getFormGroupValue() {
    return this.fillInContractFormGroup.value;
  }
  private initFormGroup(): void {
    this.fillInContractFormGroup = this.fb.group({
      departmentId: [null, [Validators.required]],
      jobTitleId: [null, [Validators.required]],
      employmentType: [null, [Validators.required]],
      monthWorkingHours: [
        null,
        [
          Validators.required,
          NumberValidator.onlyNumbers,
          (control: AbstractControl) => FieldLengthValidator.maxNumber(control, 600),
        ],
      ],
      needWorkInstructions: [true],
      dailyTravelExpenses: [
        null,
        [NumberValidator.onlyNumbers, (control: AbstractControl) => FieldLengthValidator.maxNumber(control, 10000000)],
      ],
      specialNote: [null, (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 500)],
    });
  }

  /**
   * this method is responsible for updating the data in the first page.
   */
  private updateData(): void {
    const id = this.fillInContractService.contractId;
    const data = this.fillInContractService.fillInData;
    if (data && this.id == id) {
      this.fillInContractFormGroup.patchValue(data);
    }
  }

  /**
   * this method is executed when the user selects a department from the dropdown menu and it is responsible for retrieving all job titles that belong to the selected department.
   * @param {number} id - the selected department id
   */
  public onChangeDepartment(id?) {
    this.fillInContractFormGroup.get('jobTitleId').setValue(null);
    if (!id) {
      id = +this.fillInContractFormGroup.get('departmentId').value;
      this.fillInContractService.onDepartmentChange(id).subscribe({
        next: res => {
          this.jobTitles = res.data;
        },
        error: error => {
          this.router.navigate([this.cancelUrl]);
        },
      });
    } else {
      this.fillInContractService.onDepartmentChange(id).subscribe({
        next: res => {
          this.jobTitles = res.data;
          this.fillInContractFormGroup.patchValue({ jobTitleId: this.viewContractService.contractData.jobTitle.id });
        },
        error: error => {
          this.router.navigate([this.cancelUrl]);
        },
      });
    }
  }

  /**
   * this method checks if the jobTitles array is empty or if the user didn't select a department, and it is used to disable the department's dropdown if either of these conditions is true.
   */
  public checkJobTitle(): string | boolean {
    if (this.getFormGroupValue.departmentId === null) {
      return '.validation.please-select-department-first';
    } else if (this.jobTitles.length === 0) {
      return '.validation.no-job-titles';
    } else {
      return false;
    }
  }
}
