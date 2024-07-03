import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { SaleStatus } from '../../../interfaces/sale.interface';
import { SALE_TOKEN } from '../sale-injection-token';
import { SaleComponent } from '../sale.component';
import { map } from 'rxjs';

/** Component for adding a rejected sales */

@Component({
  selector: 'app-sale-rejected',
  templateUrl: './sale-rejected.component.html',
  styleUrls: ['./sale-rejected.component.scss', '../sale.component.scss'],
  providers: [
    {
      provide: SALE_TOKEN,
      useExisting: SaleRejectedComponent,
    },
  ],
})
/**
 * this component is responsible viewing sale rejected details
 */
export class SaleRejectedComponent implements OnInit, SaleStatus {
  // the following property is responsible for the edit mode of the rejected status
  editMode: boolean = false;
  // the following property is responsible for the data of the rejected status
  data;
  rejectedFormGroup: UntypedFormGroup;

  constructor(public sale: SaleComponent) {}

  ngOnInit(): void {
    // assign rejected form group from the father component to the child component
    this.rejectedFormGroup = this.sale.saleFormGroup.get('saleRejected') as UntypedFormGroup;
    // assign the initial data from the father component into the child component
    this.data = this.rejectedFormGroup.value;
  }

  /**
   * this method is responsible for updating sale rejected data or adding it by calling a backend API
   */
  save() {
    return this.sale.salesManagementService
      .updateToRejected(
        this.sale.saleFormGroup.value,
        this.rejectedFormGroup.value,
        this.sale.saleFormGroup.value?.status == 3,
        this.sale.saleFormGroup.value.status
      )
      .pipe(
        map((sale: any) => {
          if (sale) {
            this.sale.saleFormGroup.patchValue(sale.sale);
            this.data = this.rejectedFormGroup.value;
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
    this.rejectedFormGroup.patchValue({ ...this.data });
  }
}
