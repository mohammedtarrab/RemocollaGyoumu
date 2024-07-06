import { Component, OnInit } from '@angular/core';
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ViewContractService } from 'src/app/modules/employee-contract-management/services/view-contract.service';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { EditContractService } from '../edit-contract.service';

@Component({
  selector: 'app-edit-contract-page2',
  templateUrl: './edit-contract-page2.component.html',
  styleUrls: ['./edit-contract-page2.component.scss'],
})
/**
 * this component responsible for editing the second page details of the contract
 */
export class EditContractPage2Component implements OnInit {
  private id = this.route.snapshot.paramMap.get('id');
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractList;
  public editContractFormGroup: UntypedFormGroup;
  public total: any = {};
  private categoryValues = [];
  array = [];
  public backData: any = [];
  public page1Data;
  public cancelUrl =
    'layout/' +
    availableRoutes.employeeContractManagement +
    '/' +
    availableRoutes.contractList +
    '/' +
    availableRoutes.viewContract +
    '/' +
    availableRoutes.viewContractPage1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: UntypedFormBuilder,
    private editContractService: EditContractService,
    public viewContractService: ViewContractService,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.checkPageData();
    this.updateData();
  }
  private checkPageData(): void {
    this.backData = this.viewContractService?.contractData?.template?.types;
    this.initFormGroup();
  }
  public close(): void {
    this.router.navigate([this.cancelUrl, this.id]);
  }
  /**
   * this method responsible for saving data to backend api.
   */
  public save(): void {
    this.editContractFormGroup.markAllAsTouched();
    if (this.editContractFormGroup.valid) {
      this.categoryValues = [];
      this.lookingForAmount(this.editContractFormGroup.value);
      this.viewContractService
        .updateContract(+this.id, {
          ...this.editContractService.editContractData,
          categoryValues: this.categoryValues,
        })
        .subscribe(res => {
          this.viewContractService.contractData = { ...res.contract, logo: res.logo };
          this.router.navigate(['layout/employee-contract-management/contract-list/view-contract/page-1', this.id]);
        });
    }
  }

  /**
   * this method responsible for returning all the object that contains amount to send it to the backend to store it.
   */
  private lookingForAmount(object) {
    if (object['amount'] !== undefined) return { ...object, amount: +object.amount, categoryId: object.id };
    else {
      for (let key in object) {
        let x = this.lookingForAmount(object[key]);
        if (x) this.categoryValues.push(x);
      }
    }
  }

  public checkLang(): boolean {
    return this.translate.currentLang === 'jp';
  }

  private updateData(): void {
    const id = +this.route.snapshot.paramMap.get('id');
    const data = this.editContractService.editContractData;
    if (data && id == this.editContractService.contractId) {
      this.page1Data = data;
    } else {
      this.router.navigate([this.cancelUrl, this.id]);
    }
  }

  private initFormGroup(): void {
    let group = {};
    this.backData?.map(type => {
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
                subCate.contractHasCategory[0]?.amount ? subCate.contractHasCategory[0]?.amount : 0,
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
    this.editContractFormGroup = this.fb.group(group);
  }
}
