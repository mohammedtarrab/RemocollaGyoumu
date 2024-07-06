import { Component, ChangeDetectorRef, ElementRef, ViewChild } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EmployeeManagementService } from 'src/app/modules/employee-profile-management/shared/services/employee-profile.service';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { EditModeHandlingService } from 'src/app/shared/services/edit-mode-handling.service';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { EmployeeListener } from '../../employee-listener';
import { EmployeePersonalService } from '../../employee-personal.service';
import { SalaryBank } from '../salary-bank.interface';
/**
 * Component representing the Edit Salary Section in the employee details page.
 */
@Component({
  selector: 'epm-edit-salary-section',
  templateUrl: './salary.edit.component.html',
  styleUrls: ['./salary.edit.component.scss'],
})
export class SalaryEditComponent extends EmployeeListener {
  /**
   * Reference to the salary container element.
   * @type {ElementRef}
   */
  @ViewChild('salaryContainer') private salaryContainer: ElementRef;
  public salaryForm: UntypedFormGroup;
  public accessTranslation =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.salary-bank';
  constructor(
    private employeePersonalService: EmployeePersonalService,
    public employeeChildService: EmployeeManagementService,
    public editTriggerChild: EditModeHandlingService,
    public translateServiceChild: TranslateService,
    private fb: UntypedFormBuilder,
    private detect: ChangeDetectorRef,
    routChild: ActivatedRoute,
    notifierChild: notifierService
  ) {
    super(notifierChild, employeeChildService, editTriggerChild, translateServiceChild, routChild);
    this.salaryForm = this.fb.group({
      salaryBankAccounts: fb.array([]),
    });
    let accounts = this.getData() || [];

    // Patching existing salary accounts
    for (let i = 0; i < accounts.length; i++) {
      this.patchAccount(accounts[i]);
    }
  }

  /**
   * Retrieves the salary bank account data.
   * @return {SalaryBank[]} The array of salary bank accounts.
   */
  getData() {
    return this.employeeDetails?.data.salaryBankAccounts;
  }

  /**
   * Edits the salary form and updates the employee details.
   */
  editForm() {
    this.employeePersonalService.editSalary(this.salaryForm.value, this.currentEmpId).subscribe(res => {
      this.employeeDetails.data.salaryBankAccounts = res.data;
      this.employeeChildService.employeeDetails.next(this.employeeDetails);
      this.closeEditMode();
    });
  }

  /**
   * Retrieves the salary bank accounts form array.
   * @return {UntypedFormArray} The form array of salary bank accounts.
   */
  getAccounts() {
    return this.salaryForm.get('salaryBankAccounts') as UntypedFormArray;
  }

  /**
   * Patches a salary bank account to the form array after fetching data.
   * @param {SalaryBank} accountData - The data of the salary bank account.
   */
  patchAccount(accountData: SalaryBank) {
    const accounts = this.getAccounts();
    const account = this.newAccount();
    account.patchValue(accountData);
    accounts.push(account);
  }

  /**
   * Adds a new salary bank account to the form array.
   */
  addAccount() {
    const qualifications = this.getAccounts();
    const qualification = this.newAccount();
    qualifications.push(qualification);
    this.detect.detectChanges();
    this.scrollToBottom(this.salaryContainer);
  }

  /**
   * Creates a new salary bank account form group.
   * @return {UntypedFormGroup} The form group for a new salary bank account.
   */
  newAccount() {
    return this.fb.group({
      id: [null],
      bank_name: ['', [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.max]],
      branch_name: ['', [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.max]],
      bank_account_name: ['', [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.max]],
      account_type: ['', [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.max]],
      account_number: ['', [Validators.pattern(/^[0-9]\d*$/), FieldLengthValidator.maxNotRequired]],
      use: ['', [c => FieldLengthValidator.maxNotRequired(c, 50)]],
    });
  }

  /**
   * Retrieves the control of a specific field within a salary bank account.
   * @param {UntypedFormGroup} account - The salary bank account form group.
   * @param {string} field - The field name within the account.
   * @return {AbstractControl} The form control of the specified field.
   */
  getControl(account, field: string) {
    return account.get(field);
  }
}
