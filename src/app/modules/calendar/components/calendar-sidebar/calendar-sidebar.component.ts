import {
  Component,
  Input,
  OnInit,
  Output,
  EventEmitter,
  ViewChild,
  OnChanges,
  SimpleChanges,
  OnDestroy,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { DateAdapter, MAT_DATE_LOCALE } from '@angular/material/core';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { CalendarService } from '../../services/calendar.service';
import { AddCalendarDialog } from '../../shared/dialogs/add-calendar/add-calendar.dialog';
import { EditCalendarDialog } from '../../shared/dialogs/edit-calendar/edit-calendar.dialog';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { MatCalendar } from '@angular/material/datepicker';
import { Subscription } from 'rxjs';

@Component({
  selector: 'm20-calendar-sidebar',
  templateUrl: './calendar-sidebar.component.html',
  styleUrls: ['./calendar-sidebar.component.scss'],
  providers: [{ provide: MAT_DATE_LOCALE, useValue: 'ja-JP' }],
})
/**
 * this component is responsible for the sidebar calendar
 */
export class CalendarSidebarComponent implements OnInit, OnChanges, OnDestroy {
  // the following code gets the calendar html as a child to access it from typescript file
  @ViewChild(MatCalendar, { static: false }) calendar: MatCalendar<Date>;
  accessTranslation = availableRoutes.calendar + '.' + availableRoutes.calendar;
  // the calendars from the backend contain (calendar name , calendar color , calendar type{company, employee ,own calendar})
  @Input() calendars;
  // the date of the selected day cell to show it in the sidebar calendar
  @Input() date;
  // this code is responsible for emit every new click on the sidebar calendar to the main calendar and contains the new date
  @Output() selectedDate = new EventEmitter();
  // this code is responsible for emit every selection on the calendars in the sidebar to the main calendar to display its events
  @Output() outputtedCalendar = new EventEmitter();
  // this code is responsible for emit every color selection on the calendars in the sidebar to the main calendar to display set it as the default color of the events
  @Output() calendarColor = new EventEmitter();
  // this property is responsible for categorize the calendars and if its true that means is my calendar section is opened
  isMyOpen: boolean = true;
  // this property is responsible for categorize the calendars and if its true that means is employee's calendars section is opened
  isEmployeeOpen: boolean = false;
  // this form contains an array of ids of the selected calendars
  calendarsFormGroup: UntypedFormGroup;
  // this array contains all event that belong to the particular calendar
  calendarsEvents = [];
  // this property stores the new calendar's selection subscription and unsubscribe it when the component is destroyed
  subscription: Subscription;
  // this property is responsible for determine if the user is calendar manager or just he just calendar owner
  @Input('calendarManager') calendarManager;
  constructor(
    private translate: TranslateService,
    // this property is used to translate the sidebar calendar
    private dateAdapter: DateAdapter<any>,
    private dialog: DialogService,
    private fb: UntypedFormBuilder,
    private calendarService: CalendarService
  ) {
    this.initFormGroup();
  }
  ngOnChanges(changes: SimpleChanges): void {
    // the following code is responsible for updating the selected date in the sidebar calendar
    if (changes['selected'] || changes['date']) {
      this.calendar?._goToDateInView(this.date, 'month');
    }
  }
  ngOnInit(): void {
    this.translateCalendar();
    this.initEvents();
    this.eventsOperation();
  }
  private initFormGroup() {
    this.calendarsFormGroup = this.fb.group({
      calendars: [[]],
    });
  }
  changeDate(event) {
    this.selectedDate.emit(event);
  }
  addCalendar(e, name, color?) {
    if (name == 'my-calendar') {
      this.dialog
        .openDialog(AddCalendarDialog, {
          width: '400px',
          height: '250px',
          data: {
            accessTranslation: this.accessTranslation,
            isMyCalendar: true,
          },
        })
        .subscribe(data => {
          if (data) {
            this.calendarService.addCalendar({ color, calendarableType: 'employee' }).subscribe({
              next: res => {
                this.calendars.myCalendar.unshift(res.data);
                this.calendarsEvents.push(res.data);
                this.calendarsFormGroup.get('calendars').value.push(res.data.id);
                this.calendarColor.emit(res.data.color);
              },
              error: error => {},
            });
          }
        });
    } else if (name == 'company-calendar') {
      this.dialog
        .openDialog(AddCalendarDialog, {
          width: '400px',
          height: '250px',
          data: {
            accessTranslation: this.accessTranslation,
            isMyCalendar: true,
          },
        })
        .subscribe(data => {
          if (data) {
            this.calendarService.addCalendar({ color, calendarableType: 'company' }).subscribe({
              next: res => {
                this.calendars.companyCalendar.unshift(res.data);
              },
              error: error => {},
            });
          }
        });
    } else {
      e.stopPropagation();
      this.dialog
        .openDialog(AddCalendarDialog, {
          width: '400px',
          height: '250px',
          data: {
            accessTranslation: this.accessTranslation,
            isMyCalendar: false,
          },
        })
        .subscribe(data => {
          if (data) {
            this.calendarService.addCalendar({ ...data, calendarableType: 'employee' }).subscribe({
              next: res => {
                this.calendars.employeeCalendars.unshift(res.data);
              },
              error: error => {},
            });
          }
        });
    }
  }
  editCalendar(calendar, calendarName, color) {
    this.dialog
      .openDialog(EditCalendarDialog, {
        width: '400px',
        height: '200px',
        data: {
          accessTranslation: this.accessTranslation,
        },
      })
      .subscribe(data => {
        if (data) {
          this.calendarService
            .editCalendar({
              color,
              calendarableType: 'employee',
              calendarableId: calendar.employee.id,
              id: calendar.id,
            })
            .subscribe(res => {
              this.calendars[calendarName][this.calendars[calendarName].findIndex(el => el.id == res.data.id)].color =
                res.data.color;
              this.calendarsEvents[this.calendarsEvents.findIndex(el => el.id == res.data.id)] = res.data;
              this.outputtedCalendar.emit(this.calendarsEvents);
              this.calendarColor.emit(res.data.color);
            });
        }
      });
  }
  changeCheckbox(event, calendar) {
    calendar.selected = event.checked;
    if (event.checked) {
      calendar['selected'] = true;
      this.calendarsFormGroup.get('calendars').value.push(calendar.id);
      this.calendarService.selectCalendar(this.calendarsFormGroup.get('calendars').value).subscribe(res => {
        this.calendarsEvents = res.data;
        this.outputtedCalendar.emit(this.calendarsEvents);
      });
    } else {
      calendar['selected'] = false;
      this.calendarsFormGroup.get('calendars').value.splice(
        this.calendarsFormGroup.get('calendars').value.findIndex(id => id == calendar.id),
        1
      );
      this.calendarsEvents.splice(
        this.calendarsEvents.findIndex(el => el.id == calendar.id),
        1
      );
      this.outputtedCalendar.emit(this.calendarsEvents);
    }
  }
  deleteCalendar(calendar, name) {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '400px',
        height: '250px',
        data: {
          title: 'calendar',
          nameToDelete: calendar.summary,
          msg: 'delete-msg',
        },
      })
      .subscribe(action => {
        if (action) {
          this.calendarService.deleteCalendar(calendar.id).subscribe({
            next: res => {
              this.calendars[name].splice(
                this.calendars[name].findIndex(el => el.id == calendar.id),
                1
              );
              this.calendarsEvents = this.calendarsEvents.filter(el => el.id != calendar.id);
              this.outputtedCalendar.emit(this.calendarsEvents);
            },
            error: error => {},
          });
        }
      });
  }
  translateCalendar() {
    this.translate.onLangChange.subscribe(res => {
      this.calendar._goToDateInView(this.date, 'month');
      this.dateAdapter.setLocale(res.lang == 'jp' ? 'ja-JP' : 'en-US');
    });
    if (localStorage.getItem('lang') == 'jp' || sessionStorage.getItem('lang') == 'jp') {
      this.dateAdapter.setLocale('ja-JP');
    } else if (localStorage.getItem('lang') == 'en' || sessionStorage.getItem('lang') == 'en') {
      this.dateAdapter.setLocale('en-US');
    }
  }
  /**
   * this method is responsible for initializing the event by selecting my calendar and output its events to the main calendar to display it
   */
  initEvents() {
    this.calendarsEvents = [...this.calendars?.myCalendar];
    this.outputtedCalendar.emit(this.calendarsEvents);
    this.calendarsFormGroup.get('calendars').setValue(this.calendars.myCalendar.map(el => el.id));
  }
  /**
   * this method is responsible for event operations (add event , edit event , delete event)
   */
  eventsOperation() {
    this.subscription = this.calendarService.eventOperation.subscribe(calendar => {
      if (calendar) {
        // the following code is responsible for collecting calendar index in the calendars events to update the calendar object and it subscribe on every event change
        const index = this.calendarsEvents.findIndex(el => el.id == calendar.id);
        if (index !== -1) {
          this.calendarsEvents[index] = calendar;
        } else {
          if (calendar.calendarableType == 'employee') {
            this.calendars.myCalendar[0].selected = true;
          }
          // pushing new value to calendars property in the calendars form group
          this.calendarsFormGroup.get('calendars').value.push(calendar.id);
          // sending a http request to get all the selected calendars data from the backend and emit it to the main calendar to display it
          this.calendarService.selectCalendar(this.calendarsFormGroup.get('calendars').value).subscribe(res => {
            this.calendarsEvents = res.data;
            this.outputtedCalendar.emit(this.calendarsEvents);
          });
        }
        this.outputtedCalendar.emit(this.calendarsEvents);
      }
    });
  }
  /**
   * this method is responsible for getting colors
   */
  get getColors() {
    return ['#d50000', '#f09300', '#7cb342', '#10a0e6', '#b39ddb', '#616161'];
  }

  /**
   * this method is responsible for unsubscribing all observables when the component is destroyed
   */
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.calendarService.eventOperation.next(null);
    this.calendarsFormGroup.get('calendars').setValue([]);
  }
}
