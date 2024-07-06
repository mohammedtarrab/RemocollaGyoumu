import { Component, OnInit } from '@angular/core';
import { SaleComponent } from '../sale.component';
import { ShortDateFormatService } from 'src/app/shared/services/shortDateFormat.service';
import { SalesManagementService } from '../../../services/sales-management.service';
/** Adding sale component */
@Component({
  selector: 'app-add-sale',
  templateUrl: './add-sale.component.html',
  styleUrls: ['../sale.component.scss'],
})
export class AddSaleComponent implements OnInit {
  constructor(
    public sale: SaleComponent,
    private shortDateFormatService: ShortDateFormatService,
  ) {

  }
  ngOnInit(): void {
  }
  cancel() {
    this.sale.back();
  }
  /**
   * this method is responsible for adding the sale when the user click save button
   */
  add() {
    const status = this.sale.status.value;
    let formValue = null;
    this.sale.saleFormGroup.patchValue({ status });
    const saleProposal = this.shortDateFormatService.transformToShortDate(this.sale.saleFormGroup.value.saleProposal, [
      'bidDate',
    ]);

    switch (status) {
      case 1:
        formValue = { ...this.sale.saleFormGroup.value, saleProposal };
        break;
      case 2:
        const saleAccepted = this.shortDateFormatService.transformToShortDate(
          this.sale.saleFormGroup.value.saleAccepted,
          ['contractDate']
        );
        formValue = { ...this.sale.saleFormGroup.value, saleProposal, saleAccepted };
        break;
      case 3:
        formValue = { ...this.sale.saleFormGroup.value };
        break;
      case 4:
        const saleAcc = this.shortDateFormatService.transformToShortDate(this.sale.saleFormGroup.value.saleAccepted, [
          'contractDate',
        ]);
        formValue = { ...this.sale.saleFormGroup.value, saleProposal, saleAcc };
        break;
      default:
        break;
    }
    this.sale.salesManagementService.createSale(formValue).subscribe(sale => {
      this.sale.saleFormGroup.patchValue(sale, { emitEvent: false });
      this.sale.viewMode(sale.id);
    });
  }
}
