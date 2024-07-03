import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { AnimationOptions } from 'ngx-lottie';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { ValidationHandlerService } from 'src/app/shared/services/validation-handler.service';
import { emailValidator } from 'src/app/shared/validators/email.validator';

/**
 * Angular component for handling the "Forgot Password" functionality.
 */
@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss'],
})
export class ForgotPasswordComponent implements OnInit {
  accessTranslation = availableRoutes.authPages;

  /**
   * The current year, used for display purposes.
   * @type {number}
   */
  year: number = new Date().getFullYear();

  /**
   * Form group for handling user input (email) in the forgot password form.
   * @type {UntypedFormGroup}
   */
  form: UntypedFormGroup;

  /**
   * Animation json for the forgot password page.
   * @type {AnimationOptions}
   */
  forgotPassword: AnimationOptions = {
    path: '../../../../../assets/icons/json/forgot_password.json',
  };

  constructor(
    private authenticationService: AuthenticationService,
    private fb: UntypedFormBuilder,
    private notify: notifierService,
    private validationHandlerService: ValidationHandlerService,
    private translateService: TranslateService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ['', [Validators.required, emailValidator]],
    });
    this.getLanguage();
  }

  /**
   * Handles the verification process by sending a verification email.
   * Displays success notification if successful, handles validation errors if not.
   */
  verificationByEmail() {
    const email = this.form.get('email').value as string;
    if (this.form.invalid) return;
    this.authenticationService.verificationByEmail(email).subscribe({
      next: res => {
        this.notify.showNotification(res.message, 'success');
      },
      error: error => {
        this.validationHandlerService.handlingValidationErrors(error, this.form);
      },
    });
  }

  /**
   * Retrieves the selected language from local storage and sets the translation service accordingly.
   */
  getLanguage() {
    const lang = localStorage.getItem('lang');
    if (lang === 'null' || !lang) {
      this.translateService.use('jp');
    } else this.translateService.use(lang);
  }

  /**
   * Changes the language between Japanese ('jp') and English ('en').
   * Saves the selected language to local storage.
   */
  changeLang() {
    let lang = this.translateService.currentLang;
    lang === 'jp' ? (lang = 'en') : (lang = 'jp');
    this.translateService.use(lang);
    localStorage.setItem('lang', lang);
  }
}
