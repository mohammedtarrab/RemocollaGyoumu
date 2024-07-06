import { Component, OnInit, Inject } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';
import { DOCUMENT } from '@angular/common';
import { environment } from 'src/environments/environment';
import { icons } from './core/icons';
import { AuthenticationService } from './core/services/authentication.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  apiURL = environment.apiURL;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private matIconRegistry: MatIconRegistry,
    private domSanitizer: DomSanitizer,
    private authenticationService: AuthenticationService,
    private translate: TranslateService
  ) {
    this.setAppLanguage();
  }

  ngOnInit(): void {
    // Add custom SVG icons to the material icon registry.
    icons.forEach(icon => {
      this.matIconRegistry.addSvgIcon(icon.name, this.domSanitizer.bypassSecurityTrustResourceUrl(icon.url));
    });

    // Attempt to automatically log in the user (if he has the token).
    this.authenticationService.autoLogin();
  }

  /**
   * Sets the language of the application based on the user's preference or default language.
   */

  setAppLanguage() {
    const lang = localStorage.getItem('lang');
    if (lang === 'null' || lang === null || !lang) {
      this.translate.setDefaultLang('jp');
      this.translate.use('jp');
      this.document.documentElement.lang = 'ja';
    } else {
      this.translate.setDefaultLang(lang);
      this.translate.use(lang);
      this.document.documentElement.lang = 'en';
    }
  }
}
