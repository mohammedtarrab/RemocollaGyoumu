import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, UntypedFormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ContractTemplateService } from 'src/app/modules/employee-contract-management/services/contract-template.service';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { EditContractTemplateService } from '../edit-contract-template.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { EditTemplateDialogComponent } from 'src/app/modules/employee-contract-management/dialogs/edit-template/edit-template-dialog.component';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-edit-contract-template-page2',
  templateUrl: './edit-contract-template-page2.component.html',
  styleUrls: ['./edit-contract-template-page2.component.scss'],
})

/**
 * this component responsible for editing the second page details of the contract template
 */
export class EditContractTemplatePage2Component implements OnInit {
  private formGroupProps = ['page2_title', 'description', 'base_salary', 'allowance', 'deductions', 'dynamic'];
  public types = [];
  private typeDelete = [];
  private restoreForm = {};
  public restoreMode = false;
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractTemplate;
  private viewPage1Url =
    'layout/' + availableRoutes.employeeContractManagement + '/' + availableRoutes.contractTemplate;
  private viewPage2Url =
    'layout/' + availableRoutes.employeeContractManagement + '/' + availableRoutes.contractTemplate + '/page-2';
  private previewPage1Url = `layout/${availableRoutes.employeeContractManagement}/${availableRoutes.contractTemplate}/${availableRoutes.previewContractTemplate}/${availableRoutes.previewContractTemplatePage2}`;
  public page1Data: any;
  public editContractTemplateFormGroup: UntypedFormGroup;

  private get getFormGroupValues() {
    return this.editContractTemplateFormGroup.value;
  }
  constructor(
    private fb: UntypedFormBuilder,
    private location: Location,
    private router: Router,
    private route: ActivatedRoute,
    private editContractTemplateService: EditContractTemplateService,
    public contractTemplateService: ContractTemplateService,
    public translate: TranslateService,
    private dialogService: DialogService
  ) {}

  ngOnInit(): void {
    this.checkPageData();
  }

  /**
   * this method responsible for scrolling to the top when the page loads.
   */
  ngAfterViewInit(): void {
    try {
      const element = document.getElementById('main');
      element.scrollTo(0, 0);
    } catch (err) {}
  }
  public restore(): void {
    const s = JSON.parse(JSON.stringify(this.restoreForm));
    this.formGroupProps.map(el => {
      this.editContractTemplateFormGroup.removeControl(el);
    });
  }

  /**
   * this method responsible for adding main category to the second page details of the contract template.
   * @param {string} name - the name of the father's form group
   */
  public addMainCategory(name: string) {
    const formGroup = this.fb.group({
      title: [null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]],
      subCategory: this.fb.array([]),
      soIns: [null],
      inTax: [null],
      addToOver: [null],
    });
    return (<UntypedFormArray>this.editContractTemplateFormGroup.get(name)).push(formGroup);
  }

  /**
   * this method responsible for adding main category to the second page details of the contract template.
   * @param {string} name1 - the name of the father's form group
   * @param {number} i - the index number of the father's form group
   */
  public addSubCategory(name1: string, i: number): void {
    const formGroup = this.fb.group({
      title: [null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]],
      soIns: [null],
      inTax: [null],
      addToOver: [null],
    });
    (<UntypedFormArray>(<UntypedFormArray>this.editContractTemplateFormGroup.get(name1)).at(i).get('subCategory')).push(
      formGroup
    );
    (<UntypedFormGroup>(<UntypedFormArray>this.editContractTemplateFormGroup.get(name1)).at(i)).removeControl('soIns');
    (<UntypedFormGroup>(<UntypedFormArray>this.editContractTemplateFormGroup.get(name1)).at(i)).removeControl(
      'addToOver'
    );
    (<UntypedFormGroup>(<UntypedFormArray>this.editContractTemplateFormGroup.get(name1)).at(i)).removeControl('soIns');
  }

  /**
   * Initializes the form group for editing contract template details.
   * Populates the form group with data from the contract template service.
   */
  private initFormGroup() {
    let group = this.types.map(type => {
      return this.fb.group({
        id: [type.id],
        isMain: [type.isMain],
        name: [
          type.name,
          [
            Validators.required,
            WhiteSpaceValidator.noWhiteSpace,
            (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
          ],
        ],
        categories: this.fb.array([
          ...type.categories.map(
            (category: { subCategory: any[]; id: any; name: any; soIns: any; inTax: any; addToOver: any }) => {
              if (category.subCategory.length !== 0) {
                return this.fb.group({
                  id: [category.id],
                  name: [
                    category.name,
                    [
                      Validators.required,
                      WhiteSpaceValidator.noWhiteSpace,
                      (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
                    ],
                  ],
                  subCategory: this.fb.array([
                    ...category.subCategory.map((subCate: { id: any; name: any }) => {
                      return this.fb.group({
                        id: [subCate.id],
                        name: [
                          subCate.name,
                          [
                            Validators.required,
                            WhiteSpaceValidator.noWhiteSpace,
                            (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
                          ],
                        ],
                        soIns: [category?.soIns],
                        inTax: [category?.inTax],
                        addToOver: [category?.addToOver],
                      });
                    }),
                  ]),
                });
              } else {
                return this.fb.group({
                  id: [category.id],
                  name: [
                    category.name,
                    [
                      Validators.required,
                      WhiteSpaceValidator.noWhiteSpace,
                      (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
                    ],
                  ],
                  soIns: [category?.soIns],
                  inTax: [category?.inTax],
                  addToOver: [category?.addToOver],
                  subCategory: this.fb.array([]),
                });
              }
            }
          ),
        ]),
      });
    });
    this.editContractTemplateFormGroup = this.fb.group({
      titlePage2: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
        ],
      ],
      descriptionPage2: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
        ],
      ],
      types: this.fb.array([...group]),
    });
    if (this.editContractTemplateService.contractTemplateData?.titlePage2) {
      this.editContractTemplateFormGroup.patchValue(this.editContractTemplateService.contractTemplateData);
    } else {
      this.editContractTemplateFormGroup.patchValue(this.contractTemplateService.contractTemplateData.template);
    }
  }
  /**
   * Checks whether contract template data is available. If not, retrieves the data from the service.
   * Initializes the form group with the retrieved data.
   */
  private checkPageData() {
    if (!this.contractTemplateService.contractTemplateData) {
      this.contractTemplateService
        .getContractTemplateData(this.route.snapshot.queryParamMap.get('template-year'))
        .subscribe(res => {
          this.types = this.contractTemplateService.contractTemplateData.template.types;
          this.editContractTemplateService.contractTemplateData = res.template;
          this.initFormGroup();
        });
    } else {
      if (this.editContractTemplateService.contractTemplateData?.types) {
        this.types = this.editContractTemplateService?.contractTemplateData?.types;
      } else {
        this.types = this.contractTemplateService.contractTemplateData.template.types;
        if (!this.editContractTemplateService.contractTemplateData)
          this.editContractTemplateService.contractTemplateData = {};
      }
      this.initFormGroup();
    }
  }

  /**
   * this method responsible for adding main category to the second page details of the contract template.
   * @param {any} category - the name of the father's form group
   */
  public getCategory(category: any) {
    return (<UntypedFormArray>category.get('category')).controls;
  }

  /**
   * this method responsible for adding main category to the second page details of the contract template.
   * @param {any} category - the name of the father's form group
   */
  public getFormArrayControls(name: any) {
    return (<UntypedFormArray>this.editContractTemplateFormGroup.get(name))?.controls;
  }

  /**
   * Returns the controls of the 'subCategory' form array from a given form group.
   * @param {any} category - The form group representing the category.
   * @returns {AbstractControl[]} - The controls of the 'subCategory' form array.
   */
  public getSubCategoryControls(category: any) {
    return (<UntypedFormArray>category.get('subCategory')).controls;
  }

  /**
   * Saves the edited contract template data, updates the service, and navigates to the appropriate page.
   */
  public save(): void {
    (this.editContractTemplateService.contractTemplateData = {
      ...this.editContractTemplateService.contractTemplateData,
      ...this.getFormGroupValues,
    }),
      this.dialogService
        .openDialog(EditTemplateDialogComponent, {
          size: 's',
          data: { year: this.contractTemplateService.contractTemplateData.date.to.split('-')[0] },
        })
        .subscribe(res => {
          if (res) {
            this.contractTemplateService
              .updateContractTemplateData(+this.contractTemplateService.contractTemplateData.template.id, {
                ...this.contractTemplateService.contractTemplateData?.template,
                ...this.editContractTemplateService.contractTemplateData,
              })
              .subscribe(res => {
                this.contractTemplateService.contractTemplateData = null;
                this.editContractTemplateService.contractTemplateData = null;
                this.router.navigate([this.viewPage1Url], { queryParamsHandling: 'merge' });
              });
          }
        });
  }

  /**
   * Cancels the editing process, resets contract template data, and navigates to the appropriate page.
   */
  public cancel(): void {
    this.editContractTemplateService.contractTemplateData = null;
    this.router.navigate([this.viewPage2Url], { queryParamsHandling: 'merge' });
  }

  /**
   * Updates the contract template data for preview and navigates to the preview page.
   */
  public preview(): void {
    this.editContractTemplateService.contractTemplateData = {
      ...this.editContractTemplateService.contractTemplateData,
      ...this.editContractTemplateFormGroup.value,
    };
    this.router.navigate([this.previewPage1Url], { queryParamsHandling: 'merge' });
  }

  /**
   * Returns the controls of a form array by specifying the form group and property name.
   * @param {any} formGroupName - The form group containing the form array.
   * @param {any} propName - The property name of the form array.
   * @returns {AbstractControl[]} - The controls of the specified form array.
   */
  public getFormArr(formGroupName: any, propName: any) {
    return (<UntypedFormArray>formGroupName.get(propName)).controls;
  }
  /**
   * Deletes a type from the 'types' form array.
   * @param {number} t - Index of the type to be deleted.
   * @param {any} type - The form group representing the type.
   */
  public deleteType(t: number, type: any) {
    (<UntypedFormArray>this.editContractTemplateFormGroup.get('types')).removeAt(t);
    const typeID = type.get('id').value;
    if (typeID) {
      this.typeDelete.push(typeID);
      if (this.editContractTemplateService.contractTemplateData['typeDelete']) {
        this.editContractTemplateService.contractTemplateData['typeDelete'].push(typeID);
      } else {
        this.editContractTemplateService.contractTemplateData['typeDelete'] = [typeID];
      }
    }
  }

  /**
   * Deletes a category from the 'categories' form array within a type.
   * @param {any} type - The form group representing the type.
   * @param {number} i - Index of the category to be deleted.
   * @param {any} category - The form group representing the category.
   */
  public deleteTypeCategory(type: any, i: number, category: any) {
    (<UntypedFormArray>type.get('categories')).removeAt(i);
    const categoryID = category.get('id').value;
    if (categoryID) {
      if (this.editContractTemplateService.contractTemplateData['categoryDelete']) {
        this.editContractTemplateService.contractTemplateData['categoryDelete'].push(categoryID);
      } else {
        this.editContractTemplateService.contractTemplateData['categoryDelete'] = [categoryID];
      }
    }
  }

  /**
   * Adds a main category to the 'categories' form array within a type.
   * @param {any} type - The form group representing the type.
   */
  public addTypeMainCategory(type: any) {
    const formGroup = this.fb.group({
      id: [null],
      name: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
        ],
      ],
      soIns: [false],
      inTax: [false],
      addToOver: [false],
      subCategory: this.fb.array([]),
    });
    (<UntypedFormArray>type.get('categories')).push(formGroup);
  }

  /**
   * Adds a sub-category to the 'subCategory' form array within a category.
   * @param {any} category - The form group representing the category.
   */
  public addTypeSubCategory(category: any) {
    const formGroup = this.fb.group({
      id: [null],
      name: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
        ],
      ],
      soIns: [false],
      inTax: [false],
      addToOver: [false],
    });
    (<UntypedFormArray>category.get('subCategory')).push(formGroup);
    (<UntypedFormGroup>category).removeControl('soIns');
    (<UntypedFormGroup>category).removeControl('inTax');
    (<UntypedFormGroup>category).removeControl('addToOver');
  }

  /**
   * Deletes a sub-category from the 'subCategory' form array within a category.
   * @param {any} category - The form group representing the category.
   * @param {number} i - Index of the sub-category to be deleted.
   * @param {any} subCate - The form group representing the sub-category.
   */
  public deleteTypeSubCategory(category: any, i: number, subCate: any) {
    category.addControl('soIns', this.fb.control(false));
    category.addControl('inTax', this.fb.control(false));
    category.addControl('addToOver', this.fb.control(false));
    (<UntypedFormArray>category.get('subCategory')).removeAt(i);
    const subCateID = subCate.get('id').value;
    if (subCateID) {
      if (this.editContractTemplateService.contractTemplateData['categoryDelete']) {
        this.editContractTemplateService.contractTemplateData['categoryDelete'].push(subCateID);
      } else {
        this.editContractTemplateService.contractTemplateData['categoryDelete'] = [subCateID];
      }
    }
  }

  /**
   * Adds a new type to the 'types' form array.
   */
  public addType() {
    const formGroup = this.fb.group({
      id: [null],
      isMain: [null],
      name: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
        ],
      ],
      categories: this.fb.array([
        this.fb.group({
          id: [null],
          name: [
            null,
            [
              Validators.required,
              WhiteSpaceValidator.noWhiteSpace,
              (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
            ],
          ],
          soIns: [false],
          inTax: [false],
          addToOver: [false],
          subCategory: this.fb.array([]),
        }),
      ]),
    });
    (<UntypedFormArray>this.editContractTemplateFormGroup.get('types')).push(formGroup);
  }
}
