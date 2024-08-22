import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CharterService } from '../../../services/charter.service';

@Component({
  selector: 'change-assigned-member-dialog-user',
  templateUrl: './change-assigned-member.dialog.html',
  styleUrls: ['./change-assigned-member.dialog.scss'],
})
export class ChangeAssignedMemberDialog implements OnInit {
  changeAssignedMemberGroup: FormGroup;
  currentMember;
  teamMembers;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<ChangeAssignedMemberDialog>,
    private fb: FormBuilder,

    private charterService: CharterService
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormControl();
    
  }

  cancel() {
    this.dialogRef.close();
  }

  private initFormGroup() {
    this.changeAssignedMemberGroup = this.fb.group({
      employeeId: [null, Validators.required],
    });
  }

  private updateFormControl() {
    this.changeAssignedMemberGroup.patchValue({ employeeId: this.data?.taskData.employee.id });
    this.currentMember = {
      ...this.data.taskData.employee,
      name: this.data.taskData.employee.nameFamilyKanji + ' ' + this.data.taskData.employee.nameKanji,
    };
  }

  // private getTeamMembers() {
  //   this.charterService.getProjectTeamMembers(this.data?.taskData.projectName.id, true, 'active').subscribe(res => {
  //     this.teamMembers = [...res.data.teamMembers];
  //     this.updateFormControl();
  //   });
  // }
  save() {
    this.charterService
      .changeAssignedTeamMember(this.changeAssignedMemberGroup.value, this.data.taskData.id)
      .subscribe(res => {
        this.dialogRef.close(res.data.employee);
      });
  }
}
