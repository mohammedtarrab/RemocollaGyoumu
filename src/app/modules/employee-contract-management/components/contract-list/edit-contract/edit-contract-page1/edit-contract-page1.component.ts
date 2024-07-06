import { Component, OnInit } from '@angular/core';
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CompanyDepartmentService } from 'src/app/modules/company-details-management/services/company-department.service';
import { ViewContractService } from 'src/app/modules/employee-contract-management/services/view-contract.service';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { EditContractService } from '../edit-contract.service';

@Component({
  selector: 'app-edit-contract-page1',
  templateUrl: './edit-contract-page1.component.html',
  styleUrls: ['./edit-contract-page1.component.scss'],
})
/**
 * This component is responsible for allowing Contracts Manager to edit the initial details of a contract, including department,
 * job title, employment type, daily travel expenses, work instructions, monthly working hours, and special notes.
 */
export class EditContractPage1Component implements OnInit {
  private id: number = +this.route.snapshot.paramMap.get('id');
  public departments = [];
  public jobTitles = [];
  private nextPage =
    'layout/' +
    availableRoutes.employeeContractManagement +
    '/' +
    availableRoutes.contractList +
    '/' +
    availableRoutes.editContract +
    '/' +
    availableRoutes.editContractPage2;
  private cancelUrl =
    'layout/' +
    availableRoutes.employeeContractManagement +
    '/' +
    availableRoutes.contractList +
    '/' +
    availableRoutes.viewContract +
    '/' +
    availableRoutes.viewContractPage1;
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractList;
  public editContractFormGroup: UntypedFormGroup;
  constructor(
    private fb: UntypedFormBuilder,
    private editContractService: EditContractService,
    private route: ActivatedRoute,
    private router: Router,
    private companyDepartmentService: CompanyDepartmentService,
    public viewContractService: ViewContractService
  ) {
    this.initFormGroup();
  }

  ngOnInit(): void {
    this.updateData();
    this.checkPageData();
    this.getDepartments();
  }

  /**
   * Retrieves department data if it is not available and sets it in the component.
   */
  private getDepartments() {
    if (!this.editContractService.departments) {
      this.companyDepartmentService.getDepartments.subscribe(res => {
        this.editContractService.departments = res.data;
        this.departments = this.editContractService.departments;
      });
    } else {
      this.departments = this.editContractService.departments;
    }
  }

  private initFormGroup(): void {
    this.editContractFormGroup = this.fb.group({
      departmentId: [null, Validators.required],
      jobTitleId: [null, Validators.required],
      employmentType: [null, Validators.required],
      dailyTravelExpenses: [
        null,
        [NumberValidator.onlyNumbers, (control: AbstractControl) => FieldLengthValidator.maxNumber(control, 10000000)],
      ],
      needWorkInstructions: [null],
      monthWorkingHours: [
        null,
        [
          Validators.required,
          NumberValidator.onlyNumbers,
          (control: AbstractControl) => FieldLengthValidator.maxNumber(control, 600),
        ],
      ],
      specialNote: [null, (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 500)],
    });
  }

  /**
   * Navigates to the next page for editing the contract.
   */
  public next(): void {
    this.editContractFormGroup.markAllAsTouched();
    if (this.editContractFormGroup.valid) {
      this.editContractService.contractId = this.id;
      this.editContractService.editContractData = this.editContractFormGroup.value;
      this.router.navigate([this.nextPage, this.id]);
    }
  }

  /**
   * Resets the form group and navigates to the view contract page.
   */
  public close(): void {
    this.editContractFormGroup.reset();
    this.editContractService.contractId = -1;
    this.editContractService.editContractData['page1'] = {};
    this.router.navigate([this.cancelUrl, this.id]);
  }

  /**
   * Checks if contract data is available and updates the form group accordingly.
   * Navigates to the view contract page if contract data is not available or the contract ID does not match.
   */
  private checkPageData(): void {
    if (!this.viewContractService.contractData || this.id != this.viewContractService.contractID) {
      this.router.navigate([this.cancelUrl, this.id]);
    } else {
      if (this.viewContractService.contractData?.department?.id === undefined) {
        this.editContractFormGroup.patchValue({
          ...this.viewContractService.contractData,
          departmentId: null,
          jobTitleId: null,
        });
        this.getDepartments();
      } else {
        this.editContractFormGroup.patchValue({
          ...this.viewContractService.contractData,
          departmentId: this.viewContractService.contractData?.department?.id,
          jobTitleId: this.viewContractService.contractData?.department?.id,
        });
        this.onChangeDepartment(this.viewContractService.contractData.department.id);
      }
    }
  }

  /**
   * Updates job titles based on the selected department.
   * @param {number} id - Department ID.
   */
  public onChangeDepartment(id?) {
    this.editContractFormGroup.get('jobTitleId').setValue(null);
    if (!id) {
      id = +this.editContractFormGroup.get('departmentId').value;
      this.editContractService.onDepartmentChange(id).subscribe({
        next: res => {
          this.jobTitles = res.data;
        },
        error: error => {
          this.router.navigate([this.cancelUrl]);
        },
      });
    } else {
      this.editContractService.onDepartmentChange(id).subscribe({
        next: res => {
          this.jobTitles = res.data;
          this.editContractFormGroup.patchValue({ jobTitleId: this.viewContractService.contractData.jobTitle.id });
        },
        error: error => {
          this.router.navigate([this.cancelUrl]);
        },
      });
    }
  }

  /**
   * Updates the form group with contract data if available.
   */
  private updateData(): void {
    const id = this.editContractService.contractId;
    const data = this.editContractService.editContractData;
    if (data && id == this.id) {
      this.editContractFormGroup.patchValue(data);
    }
  }

  /**
   * Checks if job titles are available for the selected department.
   * @returns {string | boolean} - Error message or false if job titles are available.
   */
  public checkJobTitle(): string | boolean {
    if (this.editContractFormGroup.value.departmentId === null) {
      return '.validation.please-select-department-first';
    } else if (this.jobTitles.length === 0) {
      return '.validation.no-job-titles';
    } else {
      return false;
    }
  }
}
