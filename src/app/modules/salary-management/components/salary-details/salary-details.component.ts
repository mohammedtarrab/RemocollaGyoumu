import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { WindowService } from 'src/app/shared/services/window.service';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { SalaryReport } from '../../interfaces/salary-report.interface';
import { SalaryManagementService } from '../../services/salary-management.service';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { MonthDialogComponent } from 'src/app/modules/employee-work-management/summary-month-report/summary-month-report.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
/**
 * Component for managing salary details.
 */
@Component({
  selector: 'm8-salary-details',
  template: `<router-outlet></router-outlet>`,
})
export class SalaryDetailsComponent implements OnInit {
  id: number;
  salaryReportDetails: SalaryReport;
  accessTranslation = availableRoutes.salaryManagement;
  accessTranslationDetails = this.accessTranslation + '.' + availableRoutes.salaryDetails;
  salaryForm: FormGroup;

  constructor(
    public router: Router,
    private fb: FormBuilder,
    public route: ActivatedRoute,
    private location: Location,
    private salaryService: SalaryManagementService,
    private dialogService: DialogService,
    public translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.id = +this.route.snapshot.paramMap.get('id');
    this.buildForm();
    this.salaryService.getSalaryReport(this.id).subscribe(res => {
      this.salaryReportDetails = res.data;
      this.initValue();
    });
  }

  /**
   * Builds the Angular form group with form controls for social insurance, income tax, and resident tax.
   */
  buildForm() {
    this.salaryForm = this.fb.group({
      socialInsurance: [
        '',
        [
          Validators.required,
          NumberValidator.onlyNumbers,
          WhiteSpaceValidator.noWhiteSpace,
          Validators.min(0),
          Validators.max(10000000000000000),
        ],
      ],
      incomeTax: [
        '',
        [
          Validators.required,
          NumberValidator.onlyNumbers,
          WhiteSpaceValidator.noWhiteSpace,
          Validators.min(0),
          Validators.max(10000000000000000),
        ],
      ],
      residentTax: [
        '',
        [
          Validators.required,
          NumberValidator.onlyNumbers,
          WhiteSpaceValidator.noWhiteSpace,
          Validators.min(0),
          Validators.max(10000000000000000),
        ],
      ],
    });
  }

  /**
   * Initializes form values based on the retrieved salary report details.
   */
  initValue() {
    if (this.salaryReportDetails?.deduction) this.salaryForm.patchValue(this.salaryReportDetails.deduction);
  }
  /**
   * Navigates back to the previous location in the browser history.
   */
  cancel() {
    return this.location.back();
  }

  /**
   * Navigates back to the salary list section.
   */
  back() {
    this.router.navigate([`/${availableRoutes.layout}/${availableRoutes.salaryManagement}`]);
  }

  /**
   * Opens the edit page based on whether it's a fill-in or edit operation.
   */
  openEdit() {
    this.salaryForm.reset();
    let pageName = 'fill-in';
    if (this.salaryReportDetails.felidBefore) pageName = 'edit';
    this.router.navigate([`${pageName}`], { relativeTo: this.route });
  }

  /**
   * Prints the current page using the WindowService.
   * @param {string} fileName Name of the file to be printed.
   */
  printPage(fileName: string) {
    WindowService.print(fileName);
  }

  /**
   * Gets a specific form control based on the field name.
   * @param {string} field Field name for the form control.
   * @returns {AbstractControl}
   */
  getControl(field: string) {
    return this.salaryForm.get(field);
  }

  /**
   * Saves the edited salary report details and navigates to the updated details page.
   */
  save() {
    this.salaryService.saveSalaryReport(this.salaryForm.value, this.id).subscribe(res => {
      this.salaryReportDetails = res.salaryReport;
      this.salaryReportDetails.felidBefore = true;
      this.router.navigate([
        `/${availableRoutes.layout}/${availableRoutes.salaryManagement}/${availableRoutes.salaryDetails}/${this.id}`,
      ]);
    });
  }

  /**
   * Opens a dialog to view the month report.
   */
  viewMonthReport() {
    this.dialogService.openDialog(MonthDialogComponent, {
      width: '90vw',
      height: '90vh',
      panelClass: 'custom-dialog-container',
      backdropClass: 'backdropBackground',
      data: { id: this.salaryReportDetails.monthReportId },
    });
  }
}
