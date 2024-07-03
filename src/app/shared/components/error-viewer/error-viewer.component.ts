import { Component, Input, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
/** Here we handle all Angular material fields validations errros */
@Component({
  selector: 'app-error-viewer',
  templateUrl: './error-viewer.component.html',
  styleUrls: ['./error-viewer.component.scss'],
})
export class ErrorViewerComponent implements OnInit {
  @Input('control') control: any;
  @Input('maxLength') maxLength: number;
  @Input('minLength') minLength: number;
  @Input('equal') equal: number;

  currentLang: string;
  validationTranslation = availableRoutes.inputValidation;

  constructor(private translate: TranslateService) {}

  ngOnInit(): void {
    this.currentLang = this.translate.currentLang;
  }
}
