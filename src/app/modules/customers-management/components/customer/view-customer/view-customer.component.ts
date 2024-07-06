import { Component, OnInit } from '@angular/core';
import { CustomerComponent } from '../customer.component';

@Component({
  selector: 'app-view-customer',
  templateUrl: './view-customer.component.html',
  styleUrls: ['../customer.component.scss'],
})
export class ViewCustomerComponent implements OnInit {
  constructor(public customer: CustomerComponent) {}

  ngOnInit(): void {}

  deleteCustomer() {
    this.customer.deleteCustomer();
  }
}
