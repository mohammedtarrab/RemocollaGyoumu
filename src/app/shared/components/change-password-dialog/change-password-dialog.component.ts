import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { notifierService } from '../notifier/notifier.service';
/** Shared change password dialog for changing account password */
@Component({
  selector: 'app-change-password-dialog',
  templateUrl: './change-password-dialog.component.html',
  styleUrls: ['./change-password-dialog.component.scss'],
})
export class ChangePasswordDialogComponent implements OnInit {
  accessTranslation = availableRoutes.authPages;
  changePasswordForm: UntypedFormGroup;
  hide1: boolean = true;
  hide2: boolean = true;

  constructor(
    private fb: UntypedFormBuilder,
    private authenticationService: AuthenticationService,
    private notify: notifierService,
    public dialogRef: MatDialogRef<ChangePasswordDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public userId: number
  ) {}

  ngOnInit(): void {
    this.changePasswordForm = this.fb.group({
      new_password: ['', [Validators.required, Validators.maxLength(20), Validators.minLength(8)]],
      new_password_confirmation: ['', [Validators.required, Validators.maxLength(20), Validators.minLength(8)]],
    });
  }

  changeUserPassword() {
    const password = this.changePasswordForm.get('new_password').value as string;
    const confirm = this.changePasswordForm.get('new_password_confirmation').value as string;

    if (confirm !== password) {
      this.changePasswordForm.get('new_password_confirmation').setErrors({ mustMatch: true });
      return;
    }

    const _self = this;
    this.authenticationService.changePassword(this.changePasswordForm.value, this.userId).subscribe({
      next: res => {
        this.notify.showNotification(res.message, 'success');
        this.authenticationService.updatePasswordFlag();
        _self.dialogRef.close('changed');
      },
      error(err) {
        this.validationHandlerService.handlingValidationErrors(err, this.changePasswordForm);
      },
    });
  }

  closeDialog() {
    this.dialogRef.close();
  }
}
