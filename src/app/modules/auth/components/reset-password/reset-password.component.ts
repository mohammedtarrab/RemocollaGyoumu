import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AnimationOptions } from 'ngx-lottie';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';

/**
 * Angular component for handling the password reset functionality.
 */
@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
})
export class ResetPasswordComponent implements OnInit {
  /**
   * Form group for handling password reset input.
   * @type {UntypedFormGroup}
   */
  public resettingForm: UntypedFormGroup;

  /**
   * Token extracted from the route query parameters for password reset.
   * @memberof ResetPasswordComponent
   */
  private token: string;

  /**
   * Email extracted from the route query parameters for password reset.
   * @type {string}
   */
  private email: string;

  /**
   * Indicates whether the password is currently hidden or not.
   * @type {boolean}
   */
  hide1: boolean = true;

  /**
   * Indicates whether the confirm password is currently hidden or not.
   * @type {boolean}
   */
  hide2: boolean = true;

  /**
   * Router state data.
   * @type {*}
   */
  routerStateData: any;

  /**
   * The current year, used for display purposes.
   * @type {number}
   */
  year: number = new Date().getFullYear();

  /**
   * Translation key for Access.
   * @type {string}
   */
  accessTranslation: string = availableRoutes.authPages;

  /**
   * Animation json for the forgot password page.
   * @type {AnimationOptions}
   */
  forgotPassword: AnimationOptions = {
    path: '../../../../../assets/icons/json/forgot_password.json',
  };

  /**
   * Selected language.
   * @type {string}
   */
  lang: string = 'jp';

  constructor(
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    private authenticationService: AuthenticationService,
    private notify: notifierService,
    private translateService: TranslateService
  ) {}

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParamMap.get('token');
    this.email = this.route.snapshot.queryParamMap.get('email');
    this.resettingForm = this.fb.group({
      password: ['', [Validators.required, Validators.maxLength(20), Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required, Validators.maxLength(20), Validators.minLength(8)]],
    });
    this.getLanguage();
  }

  /**
   * Handles the submission of the password reset form.
   */
  submitForm() {
    const password = this.resettingForm.get('password').value as string;
    const confirm = this.resettingForm.get('confirmPassword').value as string;

    // Check if the passwords match
    if (confirm !== password) {
      this.resettingForm.get('confirmPassword').setErrors({ mustMatch: true });
      return;
    }

    const resetForm = {
      email: this.email,
      password: password,
      password_confirmation: confirm,
      token: this.token,
    };

    // Call the authentication service to reset the password
    this.authenticationService.resetPassword(resetForm).subscribe({
      next: res => {
        if (res.message) this.notify.showNotification(res.message, 'success');
        this.authenticationService.login(false, {
          email: res.email,
          password: this.resettingForm.get('password').value,
        });
      },
    });
  }

  /**
   * Checks if a form field is invalid and has been touched.
   * @param {string} field The name of the form field.
   * @return {*} True if the field is invalid and touched; otherwise, false.
   */
  checkValid(field: string) {
    return this.resettingForm.controls[field].invalid && this.resettingForm.controls[field].touched;
  }

  /**
   * Checks if the passwords in the form are equal.
   * @return {*} True if the passwords are not equal; otherwise, false.
   */
  checkEquality() {
    return this.resettingForm.controls['confirmPassword'].getError('mustMatch');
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
