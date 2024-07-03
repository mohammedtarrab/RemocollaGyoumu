import { Component } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EmployeeListener } from '../employee-listener';

/** Component for Managing Employment History table list (View - Edit) in employee details page */
@Component({
  selector: 'epm-employment-history-card',
  templateUrl: './employment-history-card.component.html',
  styleUrls: ['./employment-history-card.component.scss'],
})
export class EmploymentHistoryCardComponent extends EmployeeListener {
  public cardName = 'employment-history';
  public accessTranslation =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.' + this.cardName;

  /** Opens the edit mode for Employment History table */
  openEdit() {
    this.openEditMode(this.cardName, true);
  }
  /** Get the data related to the Employment History from the parent component for M2 module */
  getData() {
    return this.employeeDetails?.data?.employeeHistory;
  }
}
