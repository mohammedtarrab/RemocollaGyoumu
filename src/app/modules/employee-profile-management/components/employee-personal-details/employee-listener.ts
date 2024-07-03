import { Component, ElementRef, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { EditModeHandlingService } from 'src/app/shared/services/edit-mode-handling.service';
import { EmployeeManagementService } from '../../shared/services/employee-profile.service';
import { EmployeeProfileDetails } from './interfaces/employee-personal.interface';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute } from '@angular/router';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
/**
 * Base component for listening to employee profile details and handling edit mode.
 * Provides common functionalities for components dealing with employee details.
 */
@Component({
  selector: 'epm-listener-subject',
  template: '',
  styles: [],
})
export class EmployeeListener implements OnDestroy {
  employeeDetails?: EmployeeProfileDetails;
  /**
   * Holds the current edit mode opened (wich card opened).
   * @type {string}
   */
  currentEdit: string;
  currentEmpId: number;
  /**
   * Holds the account types for the employee profile.
   * @type {any}
   */
  accountTypes;
  /**
   * Subscription for listening to employee details updates.
   * @type {Subscription}
   */
  subscriptionListen: Subscription;
  /**
   * Subscription for listening to global edit mode updates.
   * @type {Subscription}
   */
  subscriptionEdit: Subscription;

  constructor(
    private notifier: notifierService,
    private employeeProfileService: EmployeeManagementService,
    public editTrigger: EditModeHandlingService,
    public translateService: TranslateService,
    rout: ActivatedRoute
  ) {
    this.accountTypes = employeeProfileService.accountsTypes;
    this.currentEmpId = +rout.snapshot.paramMap.get('id');
    this.employeeDetails = this.employeeProfileService.employeeDetails.getValue();
    this.subscriptionListen = this.employeeProfileService.employeeDetails.subscribe(value => {
      this.employeeDetails = value;
    });
    this.currentEdit = this.editTrigger.globalEditMode.getValue();
    this.subscriptionEdit = this.editTrigger.globalEditMode.subscribe(edit => {
      this.currentEdit = edit;
    });
  }

  /**
   * Checks whether it's possible to open the edit mode.
   * @return {boolean} True if it's possible to open edit mode; otherwise, false.
   */
  checkToOpen() {
    if (!this.employeeDetails?.data.personalDetail?.date_of_birth?.year) return false;
    return true;
  }

  /**
   * Retrieves the date of birth details for the employee.
   * @return {any} The date of birth details.
   */
  getDetail() {
    return this.employeeDetails?.data?.personalDetail?.date_of_birth;
  }

  /**
   * Opens the edit mode for the specified card.
   * @param {string} cardName - The name of the card to open in edit mode.
   * @param {boolean} force - Flag to force opening the edit mode.
   */
  openEditMode(cardName: string, force?: boolean) {
    if (!this.employeeDetails) {
      this.employeeProfileService.getEmployeePersonalDetails(this.currentEmpId).subscribe(res => {
        this.employeeProfileService.employeeDetails.next(res);
        this.editTrigger.setPageEditMode(cardName);
      });
    } else if (force) {
      if (!this.checkToOpen()) {
        this.notifier.showNotification(this.translateService.instant('notification.prevent-edit'), 'warning');
        return;
      }
      if (this.currentEdit) {
        this.notifier.showNotification(
          this.translateService.instant('notification.already-edit-opened') +
            '(' +
            this.translateService.instant('employee-profile-management.employee.cards.' + this.currentEdit) +
            ')',
          'warning'
        );
        return;
      }
      this.editTrigger.setPageEditMode(cardName);
    } else {
      if (this.currentEdit) {
        this.notifier.showNotification(
          this.translateService.instant('notification.already-edit-opened') +
            '(' +
            this.translateService.instant('employee-profile-management.employee.cards.' + this.currentEdit) +
            ')',
          'warning'
        );
        return;
      }
      this.editTrigger.setPageEditMode(cardName);
    }
  }

  /**
   * Closes the current edit mode.
   */
  closeEditMode() {
    this.editTrigger.setPageEditMode('');
  }

  /**
   * Checks the network before opening the edit mode for the specified card.
   * @param {string} cardName - The name of the card to open in edit mode.
   */
  checkNetwork(cardName: string) {
    if (!this.employeeDetails?.data) {
      this.employeeProfileService.getEmployeePersonalDetails(this.currentEmpId).subscribe(res => {
        this.employeeProfileService.employeeDetails.next(res);
        this.editTrigger.setPageEditMode(cardName);
      });
    } else {
      this.openEditMode(cardName);
    }
  }

  /**
   * Retrieves the employment type translation key.
   * @return {string} The translation key for the employment type.
   */
  getEmploymentType() {
    let employment_type = this.employeeDetails?.data?.employment_type;
    if (employment_type) return 'employment-types.' + this.employeeProfileService.employmentTypes[+employment_type];
    else return '';
  }

  /**
   * Scrolls the container to the bottom.
   * @param {ElementRef<any>} container - The container element to scroll.
   */
  scrollToBottom(container: ElementRef<any>): void {
    try {
      container.nativeElement.scrollTop = container.nativeElement.scrollHeight;
    } catch (err) {}
  }

  /**
   * Unsubscribes from subscriptions when the component is destroyed.
   */
  ngOnDestroy(): void {
    this.subscriptionListen?.unsubscribe();
    this.subscriptionEdit?.unsubscribe();
  }
}
