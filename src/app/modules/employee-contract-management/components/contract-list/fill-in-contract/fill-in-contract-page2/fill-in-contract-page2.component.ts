import { Location } from '@angular/common';
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { FillInContractService } from 'src/app/modules/employee-contract-management/services/fill-in-contract.service';
import { ViewContractService } from 'src/app/modules/employee-contract-management/services/view-contract.service';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { NumberValidator } from 'src/app/shared/validators/must-number';

@Component({
  selector: 'm3-fill-in-contract-page2',
  templateUrl: './fill-in-contract-page2.component.html',
  styleUrls: ['./fill-in-contract-page2.component.scss'],
})
/**
 * this component responsible for fill-in the second page details of the contract
 */
export class FillInContractPage2Component implements OnInit, AfterViewInit {
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractList;
  private id: number = +this.route.snapshot.paramMap.get('id');
  private categoryValues = [];
  public arr = [];
  public page1Data;
  public fillInContractFormGroup: UntypedFormGroup;
  public cancelUrl = 'layout/' + availableRoutes.employeeContractManagement;
  private backUrl =
    'layout/' +
    availableRoutes.employeeContractManagement +
    '/' +
    availableRoutes.contractList +
    '/' +
    availableRoutes.fillInContract +
    '/' +
    availableRoutes.fillInContractPage1;
  constructor(
    private fillInContractService: FillInContractService,
    private router: Router,
    private route: ActivatedRoute,
    private location: Location,
    private fb: UntypedFormBuilder,
    public viewContractService: ViewContractService,
    public translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.checkPageData();
    this.arr = this.viewContractService?.contractData?.template?.types;
    this.initFormGroup();
    this.updateData();
  }

  ngAfterViewInit(): void {
    try {
      const element = document.getElementById('main');
      element.scrollTo(0, 0);
    } catch (err) {}
  }

  public cancel() {
    this.fillInContractFormGroup.reset('');
    this.fillInContractService.fillInData = {};
    this.router.navigate([this.cancelUrl]);
  }

  public save() {
    this.fillInContractFormGroup.markAllAsTouched();
    if (this.fillInContractFormGroup.valid) {
      this.categoryValues = [];
      this.changeValues(this.fillInContractFormGroup.value);
      this.viewContractService
        .updateContract(+this.id, {
          ...this.fillInContractService.fillInData,
          categoryValues: this.categoryValues,
        })
        .subscribe(res => {
          this.viewContractService.contractData = { ...res.contract, logo: res.logo };
          this.router.navigate(['layout/employee-contract-management/contract-list/view-contract/page-1', this.id]);
        });
    }
  }

  /**
   * this recursive method is responsible for returning the values of the form and changing it to fit the backend api.
   */
  private changeValues(object) {
    for (let key in object) {
      if (key === 'id') {
        break;
      }
      for (let key2 in object[key]) {
        if (key2 === 'id') {
          break;
        }
        if (object[key][key2].amount !== undefined) {
          this.categoryValues.push({
            amount: +object[key][key2].amount,
            note: object[key][key2].note,
            categoryId: object[key][key2].id,
          });
        } else {
          for (let key3 in object[key][key2]) {
            if (key3 === 'id') {
              break;
            }
            this.categoryValues.push({
              amount: +object[key][key2][key3].amount,
              note: object[key][key2][key3].note,
              categoryId: object[key][key2][key3].id,
            });
          }
        }
      }
    }
  }

  public checkLang(): boolean {
    return this.translate.currentLang === 'jp';
  }

  private checkPageData() {
    if (!this.viewContractService.contractData) {
      this.router.navigate([this.backUrl, this.id]);
    }
  }

  private updateData(): void {
    const id = +this.route.snapshot.paramMap.get('id');
    const data = this.fillInContractService.fillInData;
    if (data && id == this.fillInContractService.contractId) {
      this.page1Data = data;
    }
  }

  private initFormGroup(): void {
    let group = {};
    this.arr?.map(type => {
      let group2 = {};
      type.categories.map(category => {
        let group3 = {};
        if (category.subCategory.length === 0) {
          if (type.name.toLowerCase() == 'overtime') {
            group3 = {};
          } else {
            group3 = {
              id: [category.id],
              amount: [
                category.contractHasCategory[0]?.amount ? category.contractHasCategory[0]?.amount : 0,
                [
                  Validators.required,
                  NumberValidator.onlyNumbers,
                  (control: AbstractControl) => FieldLengthValidator.maxNumber(control, 10000000),
                ],
              ],
              note: [
                category.contractHasCategory[0]?.note,
                (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
              ],
            };
          }
        } else {
          category.subCategory.map(subCate => {
            group3[subCate.id.toString()] = this.fb.group({
              id: subCate.id,
              amount: [
                category.contractHasCategory[0]?.amount ? category.contractHasCategory[0]?.amount : 0,
                [
                  Validators.required,
                  NumberValidator.onlyNumbers,
                  (control: AbstractControl) => FieldLengthValidator.maxNumber(control, 10000000),
                ],
              ],

              note: [
                subCate.contractHasCategory[0]?.note,
                (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100),
              ],
            });
          });
        }
        group2[category.id.toString()] = this.fb.group({ ...group3, id: category.id });
      });

      group[type.id.toString()] = this.fb.group({ ...group2, id: type.id });
    });
    this.fillInContractFormGroup = this.fb.group(group);
  }
}
