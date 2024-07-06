import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormGroup, FormArray } from '@angular/forms';
import { Subscription } from 'rxjs';
/**
 * Component representing the dialog for adding new team members.
 */
@Component({
  selector: '',
  templateUrl: './new-team-members.dialog.html',
  styleUrls: ['./new-team-members.dialog.scss'],
})
export class AddNewTeamMembersDialog implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsList;
  teamMembersFormGroup: UntypedFormGroup;
  sub$: Subscription;
  /**
   * Flag indicating whether the dialog is in a loading state.
   * @type {boolean}
   */
  isLoading = false;
  /**
   * Flag indicating the validity status of the form.
   * @type {boolean}
   */
  formValidityStatus = false;

  /**
   * List of selected team members.
   * @type {string[]}
   */
  selectedList: string[] = [];

  /**
   * Gets the FormArray from the teamMembersFormGroup.
   */
  get formArray() {
    return this.teamMembersFormGroup.get('teamMembers') as FormArray;
  }

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<AddNewTeamMembersDialog>
  ) {
    dialogRef.disableClose = true;
  }

  ngOnInit(): void {
    this.data.fetchAllEmps ? (this.selectedList = this.data.members) : null;
  }

  /**
   * Handles the change event when the selected list of team members changes.
   * Updates the `selectedList` property accordingly.
   * @param {any[]} selectedList - The updated list of selected team members.
   */
  onSelectedListChange(selectedList: any[]): void {
    this.selectedList = selectedList;
  }

  /**
   * Handles the form validity status change.
   * Updates the `formValidityStatus` property with the provided status.
   * @param {boolean} status - The new validity status of the form.
   */
  getFormValidityStatus(status: boolean): void {
    this.formValidityStatus = status;
  }
}
