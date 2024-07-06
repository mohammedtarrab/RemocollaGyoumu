import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { EditModeHandlingService } from 'src/app/shared/services/edit-mode-handling.service';
import { EmployeeManagementService } from '../../../shared/services/employee-profile.service';
import { EmployeeListener } from '../employee-listener';
import { EmployeePersonalService } from '../employee-personal.service';
/** Component for Managing Personal Details section (View - Edit) in employee details page */

@Component({
  selector: 'epm-personal-details-card',
  templateUrl: './personal-details-card.component.html',
  styleUrls: ['./personal-details-card.component.scss'],
})
export class PersonalDetailsCardComponent extends EmployeeListener {
  public accessTranslation =
    availableRoutes.employeeProfileManagement + '.' + availableRoutes.employeeDetails + '.profile-info';
  public cardName: string = 'profile-info';

  constructor(
    public editTriggerChild: EditModeHandlingService,
    public translateServiceChild: TranslateService,
    notifierChild: notifierService,
    employeeProfileServiceChild: EmployeeManagementService,
    routChild: ActivatedRoute,
    personalService: EmployeePersonalService
  ) {
    super(notifierChild, employeeProfileServiceChild, editTriggerChild, translateServiceChild, routChild);
    personalService.getPrefecture();
  }

  /** Opens the edit mode for personal details.*/
  openEdit() {
    this.openEditMode(this.cardName, true);
  }

  /**
   * Gets the years of service with translation.
   * @return {string} - The years of service with translation.
   */
  getYearsService() {
    if (typeof this.getData()?.years_of_service === 'number')
      return this.getData()?.years_of_service + this.translateService.instant('date-picker.year-in-select');
    else return '';
  }

  /**
   * Gets information about the employee like name, blood group...
   * @return {any} - Information about the employee.
   */
  getInfo() {
    return this.employeeDetails?.data;
  }

  /**
   * Gets personal details data.
   * @return {any} - Personal details data.
   */
  getData() {
    return this.employeeDetails?.data?.personalDetail;
  }

  /**
   * Gets the work status with translation (Yes - No).
   * @return {string} - The work status with translation (Yes - No).
   */
  getWorkStatus() {
    if (this.getData()?.need_work_instructions === true) {
      return this.accessTranslation + '.yes';
    }
    if (this.getData()?.need_work_instructions === false) {
      return this.accessTranslation + '.no';
    }
    return '';
  }

  /**
   * Gets the gender with translation (Male - Female).
   * @return {string} - The gender with translation (Male - Female).
   */
  getGender() {
    const gender = this.getData()?.gender;
    if (gender) return gender === 2 ? 'gender.male' : 'gender.female';
    return '';
  }
}
