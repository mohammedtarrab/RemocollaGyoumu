import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
/**
 * LayoutComponent represents the main layout of the application.
 * It includes the navigation drawer and provides functionality
 * for handling keyboard shortcuts and language toggling.
 */
@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
})
export class LayoutComponent implements OnInit {
  /**
   * Reference to the navigation drawer.
   */
  drawer;

  constructor(private translate: TranslateService) {}

  ngOnInit(): void {
  }

  /**
   * Handles the change event of the navigation drawer.
   * Delays the update to the drawer property to the next tick using setTimeout.
   * @param {any} e - The event object representing the change in the drawer.
   * @returns {void}
   */
  change(e) {
    setTimeout(() => {
      this.drawer = e;
    }, 0);
  }

  /**
   * Toggles the language between Japanese and English.
   */
  toggleLanguage() {
    if (this.translate.currentLang === 'jp') {
      this.translate.use('en');
    } else {
      this.translate.use('jp');
    }
  }
}
