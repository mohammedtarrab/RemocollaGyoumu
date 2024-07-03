import { Component } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { EmployeeListener } from '../employee-listener';
/** Component for Managing Academic background table list (View - Edit) in employee details page */
@Component({
  selector: 'epm-academic-background',
  templateUrl: './academic-background.component.html',
  styleUrls: ['./academic-background.component.scss'],
})
export class AcademicBackgroundComponent extends EmployeeListener {
  public cardName = 'academic-background';
  public accessTranslation =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.' + this.cardName;

  /** Opens the edit mode for Academic Background table */
  openEdit() {
    this.openEditMode(this.cardName, true);
  }

  /** Get the data related to the Academic Background from the parent component for M2 module */
  getData() {
    return this.employeeDetails?.data.academicBackground;
  }
}
