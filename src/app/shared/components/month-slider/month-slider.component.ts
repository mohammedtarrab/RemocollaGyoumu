import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
interface MonthSlider {
  monthName: string;
}

/**
 * MonthSliderComponent provides a slider for navigating through months.
 */
@Component({
  selector: 'app-month-slider',
  templateUrl: './month-slider.component.html',
  styleUrls: ['./month-slider.component.scss'],
})
export class MonthSliderComponent implements OnInit, OnChanges {
  /**
   * Input representing the end date of the month.
   */
  @Input() dayEndMonth: string;

  /**
   * Input representing the start date of the month.
   */
  @Input() dayStartMonth: string;

  /**
   * Output event emitter triggered when a new month is selected.
   */
  @Output() newMonth = new EventEmitter<number>();

  /**
   * Array of months for the month slider.
   */
  months: MonthSlider[] = [];

  /**
   * Translation access.
   */
  translationAccess = availableRoutes.employeeTimeManagement + '.' + availableRoutes.listOfDayReport;

  /**
   * Current selected month.
   */
  currentMonth: number;

  constructor(public translate: TranslateService) {}

  /**
   * Initializes the months array.
   */
  ngOnInit(): void {
    this.months = [{ monthName: '' }];
    for (let i = 1; i <= 12; i++) {
      this.months.push({
        monthName: i + '⽉',
      });
    }
  }

  /**
   * Initializes the month slider when both dayStartMonth and dayEndMonth values are available.
   */
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['dayStartMonth'].currentValue && changes['dayEndMonth'].currentValue) this.initializeMonthSlider();
  }

  /**
   * Initializes the month slider based on the dayEndMonth value.
   */
  initializeMonthSlider() {
    const s = new Date(this.dayEndMonth);
    this.currentMonth = s.getMonth() + 1;
  }

  /**
   * Moves the slider to the previous month and emits the new month value.
   */
  back() {
    if (this.currentMonth > 1) {
      this.currentMonth--;
      this.newMonth.emit(this.currentMonth);
    }
  }

  /**
   * Moves the slider to the next month and emits the new month value.
   */
  forward() {
    if (this.currentMonth < this.months.length) {
      this.currentMonth = this.currentMonth + 1;
      this.newMonth.emit(this.currentMonth);
    }
  }
}
