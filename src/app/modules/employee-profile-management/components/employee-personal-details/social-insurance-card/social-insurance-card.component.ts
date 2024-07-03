import { Component } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EmployeeListener } from '../employee-listener';
/**
 * Component representing the Social Insurance Card in the employee details page.
 */
@Component({
  selector: 'emp-social-insurance',
  templateUrl: './social-insurance-card.component.html',
  styleUrls: ['./social-insurance-card.component.scss'],
})
export class SocialInsuranceComponent extends EmployeeListener {
  public accessTranslation = availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeInsuranceLedger;
  public cardName = 'social-insurance';

  /**
   * Opens the edit mode for the social insurance card.
   */
  openEdit(): void {
    this.openEditMode(this.cardName, true);
  }

  /**
   * Retrieves the data associated with social insurance.
   * @return {any} The data related to social insurance.
   */
  getData(): any {
    return this.employeeDetails?.data?.insurance;
  }
}
