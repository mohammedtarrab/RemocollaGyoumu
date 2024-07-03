import { Component, OnInit } from '@angular/core';
import { CustomerComponent } from '../customer.component';
import { Location } from '@angular/common';

@Component({
  selector: 'app-add-customer',
  templateUrl: './add-customer.component.html',
  styleUrls: ['../customer.component.scss'],
})
export class AddCustomerComponent implements OnInit {
  constructor(
    public customer: CustomerComponent,
    private location: Location
  ) {}

  ngOnInit(): void {}
  cancel() {
    this.customer.cancel();
    this.location.back();
    // this.location.back();
  }
  add() {
    this.customer.addCustomer();
  }
}
