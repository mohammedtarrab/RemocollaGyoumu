import { Component } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EmployeeListener } from '../employee-listener';
import { ColumnGrid } from '../interfaces/column.grid.interface';
/**
 * Component representing the Work Expertise Card in the employee details page.
 */
@Component({
  selector: 'epm-work-expertise-card',
  templateUrl: './work-expertise-card.component.html',
  styleUrls: ['./work-expertise-card.component.scss'],
})
export class WorkExpertiseCardComponent extends EmployeeListener {
  public cardName = 'work';
  public accessTranslation =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.' + this.cardName;

  public columns: ColumnGrid[] = [
    { field: 'job-title', columnSpan: 1 },
    { field: 'duration', columnSpan: 2 },
    { field: 'role', columnSpan: 1 },
    { field: 'responsibilities', columnSpan: 1 },
  ];

  /**
   * Retrieves the work expertise data associated with the employee.
   * @return {any} The work expertise data.
   */
  getData() {
    return this.employeeDetails?.data.workExpertise;
  }

  /**
   * Opens the edit mode for the work expertise card.
   */
  openEdit() {
    this.openEditMode(this.cardName, true);
  }
}
