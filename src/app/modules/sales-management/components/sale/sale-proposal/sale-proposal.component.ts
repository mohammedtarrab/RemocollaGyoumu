import { Component, OnInit } from '@angular/core';
import { SaleComponent } from '../sale.component';
import { SALE_TOKEN } from '../sale-injection-token';
import { SaleStatus } from '../../../interfaces/sale.interface';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { map, take } from 'rxjs';
import { fieldOptions } from '../../../interfaces/sale-field.const';
import { businessCategories } from '../../../interfaces/business-category.const';
/** Component for adding a propsal sales */
@Component({
  selector: 'app-sale-proposal',
  templateUrl: './sale-proposal.component.html',
  styleUrls: ['../sale.component.scss'],
  providers: [
    {
      provide: SALE_TOKEN,
      useExisting: SaleProposalComponent,
    },
  ],
})
/**
 * this component is responsible for viewing sale proposal details
 */
export class SaleProposalComponent implements OnInit, SaleStatus {
  // the following property is responsible for the edit mode of the proposal status
  editMode: boolean = false;
  proposalFormGroup: UntypedFormGroup;
  // the following property is responsible for the data of the proposal status
  data;
  categoryNodes;
  fieldOptions = fieldOptions;
  businessCategories = businessCategories;

  constructor(public sale: SaleComponent) {}

  /**
   * this method is responsible for updating sale proposal
   */
  save() {
    return this.sale.salesManagementService
      .updateSale(this.sale.saleFormGroup.value.id, this.proposalFormGroup.value, this.sale.saleFormGroup.value.status)
      .pipe(
        map((sale: any) => {
          if (sale) {
            this.data = { ...this.proposalFormGroup.value };
            this.sale.saleFormGroup.patchValue(sale);
            return sale;
          }
        })
      );
  }

  /**
   * this method is responsible for canceling the edit mode
   */
  cancel() {
    this.editMode = false;
    this.proposalFormGroup.patchValue({ ...this.data });
  }

  ngOnInit(): void {
    // assign proposal form group from the father component to the child component
    this.proposalFormGroup = this.sale.saleFormGroup.get('saleProposal') as UntypedFormGroup;
    // assign the initial data from the father component into the child component
    this.proposalFormGroup.valueChanges.pipe(take(1)).subscribe(data => {
      this.data = { ...data };
      if (this.data?.categoryOne)
        this.categoryNodes = [
          { ...data.categoryOne },
          { ...data.categoryTwo },
          { ...data.categoryThree },
          { ...data.categoryFour },
        ];
    });
  }

  /**
   * this method is responsible for getting the name of the sale
   */
  get saleName() {
    return this.sale.saleFormGroup.get('saleName') as UntypedFormControl;
  }

  /**
   * this method is responsible for returning the name of the options based on its enum number
   * @param type - it could be from contract type tab , business categories or field
   * @param value - the number of the option
   */
  checkOptions(type: string, value: number | string): string {
    if (type == 'co-ty') {
      switch (value) {
        case 1:
          return 'general-contractor';
        case 2:
          return 'private-sector';
        default:
          return '';
      }
    } else if (type == 'bu-ca') {
      switch (value) {
        case 1:
          return 'construction';
        case 2:
          return 'design';
        case 3:
          return 'investigation';
        case 4:
          return 'design-and-investigation';
        case 5:
          return 'public-sector-support';
        case 6:
          return 'surveying';
        default:
          return '';
      }
    } else {
      switch (value) {
        case 1:
          return 'roads';
        case 2:
          return 'steel-structure-and-concrete';
        case 3:
          return 'river-erosion-control';
        case 4:
          return 'sewerage';
        case 5:
          return 'tunnels';
        case 6:
          return 'surveying';
        case 7:
          return 'other';
        default:
          return '';
      }
    }
  }
}
