import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormBuilder, UntypedFormControl } from '@angular/forms';
import { CharterService } from '../../../services/charter.service';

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
    private dialogRef: MatDialogRef<SelectableEmployeesListDialog>,
    private fb: UntypedFormBuilder,
    public charterService: CharterService,
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
  }

  cancel() {
    this.dialogRef.close();
  }

  private initFormGroup() {
    // this.selectableEmployeesListFormGroup = this.fb.group({
    // })
  }
  private updateFormGroup() {
    // this.selectableEmployeesListFormGroup.patchValue({...this.data})
  }
  onSelectedListChange(selectedList) {
    this.selectedList = selectedList;
  }
  save() {


    this.charterService.addProjectTeamMembers(this.data.id, { employeeIds: this.selectedList.map(el => el.id) }).subscribe(res => {
      this.dialogRef.close(res.data.teamMembers);
      // this.gridOptions.api.setRowData(res.data.employees);
    });
  }
}
