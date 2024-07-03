import { Component } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EmployeeListener } from '../employee-listener';

/** Component for Managing Family Details table list (View - Edit) in employee details page */
@Component({
  selector: 'epm-family-details-card',
  templateUrl: './family-details-card.component.html',
  styleUrls: ['./family-details-card.component.scss'],
})
export class FamilyDetailsCardComponent extends EmployeeListener {
  public cardName = 'family-details';
  public accessTranslation =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.' + this.cardName;

  /** Opens the edit mode for Family Details table */
  openEdit() {
    this.openEditMode(this.cardName);
  }

  /** Get the data related to the Family Details from the parent component for M2 module */
  getData() {
    return this.employeeDetails?.data?.familyDetails;
  }

  /** Gender getter */
  getGender(member) {
    if (member.gender) return member.gender === 2 ? 'gender.male' : 'gender.female';
    return '';
  }
}
