import { Component, OnInit, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatInput } from '@angular/material/input';
import { TranslateService } from '@ngx-translate/core';
import { AnimationOptions } from 'ngx-lottie';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { emailValidator } from 'src/app/shared/validators/email.validator';

/**
 * Angular component for handling the user "Login" functionality.
 */
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  /**
   * Reference to the MatInput for the email field.
   * @type {MatInput}
   */
  @ViewChild('email') emailField: MatInput;

  /**
   * Form group for handling user login input.
   * @type {UntypedFormGroup}
   */
  loginForm: UntypedFormGroup;

  /**
   * Indicates whether the password is currently hidden or not.
   * @type {boolean}
   */
  hide: boolean = true;

  /**
   * The current year, used for display purposes.
   * @type {number}
   */
  year: number = new Date().getFullYear();

  /**
   * Translation key for Access
   */
  accessTranslation = availableRoutes.authPages;

  /**
   * Animation json for the login Page.
   * @type {AnimationOptions}
   */
  loginSvg: AnimationOptions = {
    path: '../../../../../assets/icons/json/login.json',
  };

  constructor(
    private authenticationService: AuthenticationService,
    private translateService: TranslateService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.getLanguage();
    this.loginForm = this.fb.group({
      email: this.fb.control('', [Validators.required, emailValidator]),
      password: this.fb.control('', [Validators.required]),
      rememberMe: this.fb.control(false),
    });
  }

  /**
   * Handles the login process by calling the login method from the authentication service.
   */
  login() {
    const rememberMe = this.loginForm.get('rememberMe').value;
    this.authenticationService.login(rememberMe, this.loginForm.value);
  }

  /**
   * Retrieves the form control for a given field.
   * @param {string} field The name of the form field.
   * @return {*} The form control for the specified field.
   */
  getControl(field: string) {
    return this.loginForm.get(field);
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
