import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
/**
 * Component for the Role and Responsibilities of the project member dialog.
 */
@Component({
  selector: '',
  templateUrl: './role-responsibilities-dialog.component.html',
  styleUrls: ['./role-responsibilities-dialog.component.scss'],
})
export class RoleResponsibilitiesDialogComponent implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsList;
  teamMemberFormGroup: UntypedFormGroup;
  sub$: Subscription;
  isLoading = false;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { role: string; responsibilities: string; tecris: boolean },
    public dialogRef: MatDialogRef<RoleResponsibilitiesDialogComponent>,
    private fb: UntypedFormBuilder
  ) {
    dialogRef.disableClose = false;
  }

  ngOnInit(): void {
    this.initFormGroup();
  }

  private initFormGroup() {
    this.teamMemberFormGroup = this.fb.group({
      role: [this.data.role, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 20)]],
      responsibilities: [
        this.data.responsibilities,
        [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100)],
      ],
      // tecris: [this.data.tecris, [Validators.required]],
    });
  }

  /**
   * Handles the save action for team member details.
   * Closes the dialog if the form is valid, otherwise does nothing.
   * @returns {void}
   */
  saveMemberDetails() {
    if (!this.teamMemberFormGroup.valid) return;
    this.dialogRef.close(this.teamMemberFormGroup.value);
  }
}
