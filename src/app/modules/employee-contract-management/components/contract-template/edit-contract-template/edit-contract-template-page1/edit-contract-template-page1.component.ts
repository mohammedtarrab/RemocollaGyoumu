import { Component, OnInit } from '@angular/core';
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ContractTemplateService } from 'src/app/modules/employee-contract-management/services/contract-template.service';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { EditContractTemplateService } from '../edit-contract-template.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-edit-contract-template-page1',
  templateUrl: './edit-contract-template-page1.component.html',
  styleUrls: ['./edit-contract-template-page1.component.scss'],
})
/**
 * this component responsible for editing the first page details of the contract template
 */
export class EditContractTemplatePage1Component implements OnInit {
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractTemplate;
  public editContractTemplateFormGroup: UntypedFormGroup;
  public previewLink =
    'layout/' +
    availableRoutes.employeeContractManagement +
    '/' +
    availableRoutes.contractTemplate +
    '/' +
    availableRoutes.previewContractTemplate +
    '/' +
    availableRoutes.previewContractTemplatePage1;
  public nextPageLink =
    'layout/' +
    availableRoutes.employeeContractManagement +
    '/' +
    availableRoutes.contractTemplate +
    '/' +
    availableRoutes.editContractTemplate +
    '/' +
    availableRoutes.editContractTemplatePage2;
  private viewTemplateUrl =
    'layout/' + availableRoutes.employeeContractManagement + '/' + availableRoutes.contractTemplate;

  /**
   * Gets the value of the form group.
   */
  get getFormGroupValue() {
    return this.editContractTemplateFormGroup.value;
  }

  constructor(
    private fb: UntypedFormBuilder,
    private editContractTemplateService: EditContractTemplateService,
    private router: Router,
    public contractTemplateService: ContractTemplateService,
    private route: ActivatedRoute,
    public translate: TranslateService
  ) {
    this.initFormGroup();
  }

  ngOnInit(): void {
    this.checkPageData();
  }

  /**
   * Checks if contract template data is available and updates the form group accordingly.
   */
  private checkPageData(): void {
    if (!this.contractTemplateService.contractTemplateData) {
      this.contractTemplateService
        .getContractTemplateData(this.route.snapshot.queryParamMap.get('template-year'))
        .subscribe(res => {
          this.editContractTemplateFormGroup.patchValue(this.contractTemplateService?.contractTemplateData.template);
        });
    } else {
      if (this.editContractTemplateService.contractTemplateData) {
        this.editContractTemplateFormGroup.patchValue(this.editContractTemplateService.contractTemplateData);
      } else {
        this.editContractTemplateFormGroup.patchValue(this.contractTemplateService?.contractTemplateData.template);
      }
    }
  }

  private initFormGroup(): void {
    this.editContractTemplateFormGroup = this.fb.group({
      titlePage1: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
        ],
      ],
      descriptionPage1: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
        ],
      ],
      withLogo: [true, [Validators.required]],
    });
  }

  /**
   * Navigates to the next page for editing the contract template.
   */
  public next(): void {
    this.editContractTemplateService.contractTemplateData = this.getFormGroupValue;
    this.router.navigate([this.nextPageLink], { queryParamsHandling: 'merge' });
  }

  /**
   * Cancels the editing process and navigates back to view the contract template.
   */
  public cancel(): void {
    this.editContractTemplateService.contractTemplateData = null;
    this.router.navigate([this.viewTemplateUrl], { queryParamsHandling: 'merge' });
  }

  /**
   * Navigates to the preview page for the edited contract template.
   */
  public preview(): void {
    this.editContractTemplateService.contractTemplateData = this.getFormGroupValue;
    this.router.navigate([this.previewLink], { queryParamsHandling: 'merge' });
  }
}
