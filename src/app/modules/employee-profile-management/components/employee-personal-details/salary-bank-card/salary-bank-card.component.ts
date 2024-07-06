import { Component } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EmployeeListener } from '../employee-listener';

/**
 * Component representing the Salary Bank Card in the employee details page.
 */
@Component({
  selector: 'emp-salary-bank-card',
  templateUrl: './salary-bank-card.component.html',
  styleUrls: ['./salary-bank-card.component.scss'],
})
export class SalaryBankCardComponent extends EmployeeListener {
  public accessTranslation: string =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.salary-bank';
  public cardName = 'salary-bank';

  /**
   * Opens the edit mode for the salary bank card.
   */
  openEdit(): void {
    this.openEditMode(this.cardName);
  }

  /**
   * Retrieves the salary bank account data.
   * @return {any} The salary bank account information.
   */
  getData(): any {
    return this.employeeDetails?.data.salaryBankAccounts;
  }
}
