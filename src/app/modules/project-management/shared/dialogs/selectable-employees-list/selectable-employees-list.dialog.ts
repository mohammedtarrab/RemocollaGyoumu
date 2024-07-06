import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormControl } from '@angular/forms';
/**
 * A dialog component for selecting employees with an option to save the selected list when adding new project.
 */
@Component({
  selector: 'selectable-employees-list-dialog-user',
  templateUrl: './selectable-employees-list.dialog.html',
  styleUrls: ['./selectable-employees-list.dialog.scss'],
})
export class SelectableEmployeesListDialog implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;
  userId: UntypedFormControl;
  selectedList = [];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<SelectableEmployeesListDialog>
  ) {}

  ngOnInit(): void {}

  /**
   * Cancels and closes the dialog without saving changes.
   * @memberof SelectableEmployeesListDialog
   */
  cancel() {
    this.dialogRef.close();
  }

  /**
   * Handles the change in the selected list.
   * @param {any[]} selectedList - The updated selected list.
   */
  onSelectedListChange(selectedList) {
    this.selectedList = selectedList;
  }

  /**
   * Saves the selected list by emitting an array of selected employee IDs.
   */
  save() {
    this.dialogRef.close(this.selectedList.map(el => el.id));
  }
}
