import { Component } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EmployeeListener } from '../employee-listener';
/**
 * Component representing the Qualification Card for managing qualifications in the employee details page.
 */
@Component({
  selector: 'epm-qualification-card',
  templateUrl: './qualification-card.component.html',
  styleUrls: ['./qualification-card.component.scss'],
})
export class QualificationCardComponent extends EmployeeListener {
  public cardName = 'qualification';
  public accessTranslation =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.' + this.cardName;
  /**
   * Columns to be displayed in the qualification card.
   * @type {string[]}
   */
  public columns = ['title', 'acquisition-date', 'qualification-number', 'renewal-date'];

  /**
   * Opens the edit mode for the qualification card.
   */
  openEdit() {
    this.openEditMode(this.cardName, true);
  }

  /**
   * Retrieves the qualification data.
   * @return {any} The qualification information.
   */
  getData(): any {
    return this.employeeDetails?.data.qualification;
  }
}
