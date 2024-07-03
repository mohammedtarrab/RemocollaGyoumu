import { Component, AfterViewInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DateTranslatePipe } from 'src/app/shared/pipes/dateTranslate.pipe';
import { SalaryDetailsComponent } from '../salary-details.component';
/**
 * Component for viewing salary details.
 */
@Component({
  selector: 'm8-view-salary-details',
  templateUrl: './view-salary-details.component.html',
  styleUrls: ['../salary-details.component.scss'],
  providers: [DateTranslatePipe],
})
export class ViewSalaryDetailsComponent implements AfterViewInit {
  constructor(
    public salaryDetails: SalaryDetailsComponent,
    public dateTranslatePipe: DateTranslatePipe,
    public translateService: TranslateService
  ) {}

  ngAfterViewInit(): void {
    // this.dateTranslatePipe.transform('ast', this.translateService.currentLang);
    // try {
    //   const element = document.getElementById('main');
    //   element.scrollTo(0, 0);
    // } catch (err) {}
  }
}
