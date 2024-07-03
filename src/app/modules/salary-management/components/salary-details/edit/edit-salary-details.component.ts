import { Component, OnInit } from '@angular/core';
import { SalaryDetailsComponent } from '../salary-details.component';
/**
 * Component for editing salary details.
 */
@Component({
  selector: 'm8-edit-salary-details',
  templateUrl: './edit-salary-details.component.html',
  styleUrls: ['../salary-details.component.scss', './edit-salary-details.component.scss'],
})
export class EditSalaryDetailsComponent implements OnInit {
  constructor(public salaryDetails: SalaryDetailsComponent) {}

  ngOnInit(): void {
    this.salaryDetails.initValue();
  }

  cancel() {
    this.salaryDetails.router.navigate(['../'], { relativeTo: this.salaryDetails.route });
  }
}
