import { Component, OnInit } from '@angular/core';
import { CustomerComponent } from '../customer.component';
import { Location } from '@angular/common';

@Component({
  selector: 'app-edit-customer',
  templateUrl: './edit-customer.component.html',
  styleUrls: ['../customer.component.scss'],
})
export class EditCustomerComponent implements OnInit {
  constructor(public customer: CustomerComponent, private location: Location) {}

  ngOnInit(): void {}

  cancel() {
    this.customer.cancel();
    // the following code is used to redirect the user to the previous page
    this.location.back();
  }
  /**
   * this method is responsible for updating customer details data
   */
  update() {
    this.customer.updateCustomer();
  }
}
