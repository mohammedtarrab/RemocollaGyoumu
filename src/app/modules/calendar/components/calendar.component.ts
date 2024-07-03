import { Component, OnInit, ViewChild } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { CalendarOptions, DateInput, DateSelectArg, EventClickArg } from '@fullcalendar/core';
import interactionPlugin from '@fullcalendar/interaction';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import { FullCalendarComponent } from '@fullcalendar/angular';
import * as moment from 'moment';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { AddCalendarEventDialog } from '../shared/dialogs/add-calendar-event/add-calendar-event.dialog';
import { ViewCalendarEventDialog } from '../shared/dialogs/view-calendar-event/view-calendar-event.dialog';
import { EditCalendarEventDialog } from '../shared/dialogs/edit-calendar-event/edit-calendar-event.dialog';
import { CalendarService } from '../services/calendar.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { permissions } from 'src/app/core/constants/permissions';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { CalendarRepeatDialog } from '../shared/dialogs/calendar-repeat/calendar-repeat.dialog';

@Component({
  selector: 'calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss'],
})
/**
 * this component is responsible for viewing the main calendar that contains months,weeks and days
 */
export class CalendarComponent implements OnInit {
  @ViewChild(FullCalendarComponent, { static: true }) calendarComponentRef: FullCalendarComponent;
  // the title of the main calendar
  title: string;
  // the current date
  dateSelected = new Date();
  // the following properties are used to define the start of the month and the end
  monthDateStart: string;
  monthDateEnd: string;
  accessTranslation = availableRoutes.calendar + '.' + availableRoutes.calendar;
  // the color of the events
  eventColor: string;
  monthStartDay: number;
  // the following property is responsible for storing selected calendars as an array
  calendars;
  // the following property define if the user has calendar manager role
  isCalendarManager;
  // the following property contains all calendar options including (plugins,locale,date alignment,etc...)
  calendarOptions: CalendarOptions = {
    plugins: [interactionPlugin, dayGridPlugin, timeGridPlugin],
    headerToolbar: null,
    initialView: 'dayGridMonth',
    weekends: true,
    editable: true,
    selectable: true,
    selectMirror: true,
    dayMaxEvents: 5,
    select: this.handleDateSelect.bind(this),
    eventClick: this.viewEvent.bind(this),
    locale: moment.locale('ja-JP'),
    firstDay: 1,
    dateAlignment: 'day',
    scrollTime: '00:00:00',
    selectAllow: this.handleSelect.bind(this),
    slotDuration: '00:15:00',
    fixedWeekCount: false,
    eventTimeFormat: {
      hour: '2-digit',
      minute: '2-digit',
      omitZeroMinute: false,
      meridiem: false,
      hour12: false,
    },
    slotLabelFormat: {
      hour: '2-digit',
      minute: '2-digit',
      omitZeroMinute: false,
      meridiem: false,
      hour12: false,
    },
    unselectAuto: false,
    eventChange: this.eventChange.bind(this),
  };
  constructor(
    private authService: AuthenticationService,
    private translate: TranslateService,
    private dialogService: DialogService,
    private calendarService: CalendarService,
    private notifierService: notifierService
  ) {
    // the following code subscribe on every language change to update calendar translations
    this.translate.onLangChange.subscribe(res => {
      this.onLanguageChange(res.lang);
    });
  }

  ngOnInit(): void {
    // the following code checks if the user is a calendar manager or just a calendar owner
    this.isCalendarManager = this.authService.checkPermission(permissions.m20_add_calendar);
    // the following code gets the data by calling a backend API
    this.initApi();
  }
  initApi() {
    this.calendarService.getCalendars().subscribe({
      next: res => {
        this.monthDateStart = res.startDate;
        this.monthDateEnd = res.endDate;
        this.monthStartDay = new Date(res.startDate).getDate();
        this.calendarComponentRef.getApi().gotoDate(new Date(res.startDate));
        if (localStorage.getItem('lang')) {
          this.onLanguageChange(localStorage.getItem('lang'));
        } else {
          this.onLanguageChange(sessionStorage.getItem('lang'));
        }
        this.calendars = res;
        this.calendarComponentRef.options.eventColor = res?.myCalendar[0]?.color;
      },
      error: error => {},
    });
  }
  /**
   * this method is called when the user changes the date from the sidebar calendar and it's used to update today property date
   * @param event - the date from the sidebar calendar
   */
  changeDate(event) {
    this.today(event);
  }

  /**
   * this method is called when the user select a day cell in the calendar and it's used to get the information from the cell (date,event's start,event's end)
   * @param selectInfo - contains day cell data
   */
  handleDateSelect(selectInfo: DateSelectArg) {
    const calendarApi = selectInfo.view.calendar;
    const startDate = selectInfo.start;
    const endDate = new Date(selectInfo.end);
    if (this.calendarComponentRef.getApi().view.type === 'dayGridMonth') {
      // the following code increment the end date by 1 day
      endDate.setDate(endDate.getDate() - 1);
    }
    this.addEvent(calendarApi, startDate, endDate, selectInfo);
  }

  /**
   * this method is responsible for updating calendar translations on every language change
   * @param lang - the new language
   */
  onLanguageChange(lang) {
    this.calendarComponentRef.options.locale = moment.locale(lang == 'jp' ? 'ja' : 'en-GB');
    this.calendarComponentRef.options.allDayText = lang == 'jp' ? '全日' : 'all day';
    this.calendarComponentRef.options.moreLinkText = lang == 'jp' ? 'もっと見る' : 'more';
  }
  /**
   * this method is responsible for redirecting user to the current day and it's called when the user clicks today button
   */
  today(date?) {
    // the following code set the range of the month based on monthStartDay property that comes from the backend
    if (date) {
      const tDate = new Date(date);
      const starDate = new Date(tDate);
      starDate.setDate(this.monthStartDay);
      if (tDate >= starDate) {
        const fDate = new Date(tDate);
        fDate.setDate(this.monthStartDay);
        this.calendarComponentRef.getApi().gotoDate(fDate);
        this.dateSelected = date;
        return;
      }
      const fDate = new Date(tDate);
      fDate.setMonth(fDate.getMonth() - 1);
      fDate.setDate(this.monthStartDay);
      this.calendarComponentRef.getApi().gotoDate(fDate);
      this.dateSelected = date;
      return;
    }
    if (this.calendarComponentRef.getApi().view.type == 'dayGridMonth') {
      // the following code set the range of month-day view (month start day ,month end day)
      const today = new Date();
      const starDate = new Date(today);
      starDate.setDate(this.monthStartDay);
      if (today >= starDate) {
        const fDate = new Date(today);
        fDate.setDate(this.monthStartDay);
        this.calendarComponentRef.getApi().gotoDate(fDate);
      } else {
        const fDate = new Date(today);
        fDate.setMonth(fDate.getMonth() - 1);
        fDate.setDate(this.monthStartDay);
        this.calendarComponentRef.getApi().gotoDate(fDate);
        this.dateSelected = fDate;
      }
    } else if (this.calendarComponentRef.getApi().view.type == 'timeGridWeek') {
      // the following code set the range of week-day view (month start day ,month end day)
      let today = new Date();
      let daysSinceMonday = today.getDay() - 1;
      if (daysSinceMonday < 0) {
        daysSinceMonday = 6;
      }
      let monday = new Date(today.getTime() - daysSinceMonday * 86400000);
      this.calendarComponentRef.getApi().gotoDate(monday);
    } else {
      // the following code set the range of day view (month start day ,month end day)
      this.calendarComponentRef.getApi().gotoDate(new Date());
    }
  }

  /**
   * this method is responsible for returning for the previous (month,week or day)
   */
  back() {
    if (this.calendarComponentRef.getApi().view.type == 'dayGridMonth') {
      // the following code directs the user to the previous month by subtracting 1 month from the current date
      const prevMonth = new Date(this.calendarComponentRef.getApi().getDate());
      prevMonth.setMonth(prevMonth.getMonth() - 1);
      prevMonth.setDate(this.monthStartDay);
      this.calendarComponentRef.getApi().gotoDate(prevMonth);
    } else if (this.calendarComponentRef.getApi().view.type == 'timeGridWeek') {
      // the following code directs the user to the previous week by subtracting 7 days from the current date
      let prevWeek = new Date(this.calendarComponentRef.getApi().getDate());
      prevWeek.setDate(prevWeek.getDate() - 7);
      this.calendarComponentRef.getApi().gotoDate(prevWeek);
    } else {
      // the following code directs the user to the previous day by subtracting 1 days from the current date
      let prevDay = new Date(this.calendarComponentRef.getApi().getDate());
      prevDay.setDate(prevDay.getDate() - 1);
      this.calendarComponentRef.getApi().gotoDate(prevDay);
    }
  }
  next() {
    if (this.calendarComponentRef.getApi().view.type == 'dayGridMonth') {
      // the following code directs the user to the next month by incrementing 1 month to the current date
      const nextMonth: Date = new Date(this.calendarComponentRef.getApi().getDate());
      nextMonth.setMonth(nextMonth.getMonth() + 1);
      nextMonth.setDate(this.monthStartDay);
      this.calendarComponentRef.getApi().gotoDate(nextMonth);
    } else if (this.calendarComponentRef.getApi().view.type == 'timeGridWeek') {
      // the following code directs the user to the next week by incrementing 7 days to the current date
      const nextWeek = new Date(this.calendarComponentRef.getApi().getDate());
      nextWeek.setDate(nextWeek.getDate() + 7);
      this.calendarComponentRef.getApi().gotoDate(nextWeek);
    } else {
      // the following code directs the user to the next day by incrementing 1 day to the current date
      const nextDay = new Date(this.calendarComponentRef.getApi().getDate());
      nextDay.setDate(nextDay.getDate() + 1);
      this.calendarComponentRef.getApi().gotoDate(nextDay);
    }
  }
  /**
   * this method is responsible for changing calendar view (month-day view,week-day view,day view)
   * @param e - it can be either month,week or day
   */
  dateDisplayChange(e) {
    if (e.value == 'month') {
      // update month start day and month end day in the month-day view and change the view into month-day view
      const currentDate = new Date(this.calendarComponentRef.getApi().getDate());
      const starDate = new Date(currentDate);
      starDate.setDate(this.monthStartDay);
      if (currentDate >= starDate) {
        const date = new Date(currentDate);
        date.setDate(this.monthStartDay);
        this.calendarComponentRef.getApi().gotoDate(date);
      } else {
        const date = new Date(currentDate);
        date.setMonth(date.getMonth() - 1);
        date.setDate(this.monthStartDay);
        this.calendarComponentRef.getApi().gotoDate(date);
      }
      this.calendarComponentRef.getApi().changeView('dayGridMonth');
    } else if (e.value == 'week') {
      // update month start day and month end day in the week-day view and change the view into week-day view
      let today = this.calendarComponentRef.getApi().getDate();
      let daysSinceMonday = today.getDay() - 1;
      if (daysSinceMonday < 0) {
        daysSinceMonday = 6;
      }
      let monday = new Date(today.getTime() - daysSinceMonday * 86400000);
      this.calendarComponentRef.getApi().gotoDate(monday);
      this.calendarComponentRef.getApi().changeView('timeGridWeek');
    } else {
      // change the view into day view
      this.calendarComponentRef.getApi().changeView('timeGridDay');
    }
  }
  /**
   * this method is responsible for enabling the selection of the day cell if the startDate equal to endDate in the month-day view otherwise it's always true
   * @param selectInfo - contains (event start date,event end date)
   */
  handleSelect(selectInfo) {
    if (this.calendarComponentRef.getApi().view.type !== 'dayGridMonth') {
      return selectInfo.start.getDate() === selectInfo.end.getDate();
    } else {
      return true;
    }
  }
  /**
   * this method is called when the event changes by stretching it or change its place by drag and drop
   * @param info - contains the old data before the change and the new data after the change
   */
  eventChange(info) {
    // the following code checks if the user change allDay property by dragging the event from the month-day cell and drop it in the week-day cell
    if (info.oldEvent.allDay !== info.event.allDay) {
      // the following code revert the event to the previous one if the condition was true
      info.revert();
      return;
    }
    if (!info.event.allDay) {
      // the following code checks if the user stretch the event to include two days in the week-day view
      if (info.event.start.getDate() !== info.event.end.getDate()) {
        info.revert();
        return;
      }
    }
    // the following code checks if the user has access to make changes to the event
    if (!info.event.extendedProps['access']) {
      // the following code reverts event's data if the user didn't have the access to the event
      info.revert();
      this.notifierService.showNotification(
        this.translate.instant(this.accessTranslation + '.unable-to-edit-others-events')
      );
      return;
    }
    if (info) {
      // the following code checks if the event's repeat type isn't "does not repeat" type to open "calendar repeat" dialog
      if (info.event.extendedProps['recurrencePatternType'] !== 1) {
        this.dialogService
          .openDialog(CalendarRepeatDialog, {
            width: '25vw',
            height: '43vh',
            data: {
              accessTranslation: this.accessTranslation,
              editMode: true,
              allEvents:
                moment(info.oldEvent.start).format('DD/MM/YYYY') == moment(info.event.start).format('DD/MM/YYYY') &&
                moment(info.oldEvent.end).format('DD/MM/YYYY') == moment(info.event.end).format('DD/MM/YYYY'),
            },
          })
          .subscribe(flag => {
            if (flag) {
              this.calendarService
                .editEvent(
                  {
                    id: info.event.id,
                    summary: info.event.title,
                    startDate: info.event.start,
                    endDate: info.event.end,
                    allDay: info.event.allDay,
                    recurrencePatternType: info.event.extendedProps['recurrencePatternType'],
                    calendar: info.event.extendedProps['calendar'].id,
                  },
                  flag
                )
                .subscribe({
                  next: res => {
                    this.calendarService.eventOperation.next(res.calendar);
                  },
                  error: error => {
                    // the following code reverts the event if error was occurred
                    info.revert();
                  },
                });
            } else {
              info.revert();
            }
          });
      } else {
        //the following code edits the event if it was "does not repeat" type without opening any extra dialog
        this.calendarService
          .editEvent({
            id: info.event.id,
            summary: info.event.title,
            startDate: info.event.start,
            endDate: info.event.end,
            allDay: info.event.allDay,
            recurrencePatternType: info.event.extendedProps['recurrencePatternType'],
            calendar: info.event.extendedProps['calendar'].id,
          })
          .subscribe({
            next: res => {
              this.calendarService.eventOperation.next(res.calendar);
            },
            error: error => {
              info.revert();
            },
          });
      }
    }
  }
  /**
   * this method is called when the user select a calendar from the sidebar tab
   * @param data - contains all selected calendars that include the selected calendar data (events, calendar name)
   */
  selectCalendar(data) {
    let events = [];
    if (data.length > 0) {
      // the following code loops on all the selected calendar and pushes its events to the events array
      data.forEach(calendar => {
        calendar.events.forEach(event => {
          events.push({
            ...event,
            start: new Date(event.startDate),
            end: new Date(event.endDate),
            title: event.summary,
            allDay: event.allDay ? true : false,
          });
        });
      });
    }
    this.calendarComponentRef.events = events;
  }

  /**
   * this method is called on every color change in the calendars
   * @param color - contains the color
   */
  calendarColor(color) {
    if (color) {
      // the following code sets the color of the current calendar
      this.calendarComponentRef.options.eventColor = color;
    }
  }
  /**
   * this method is responsible for editing the event
   * @param clickInfo - contains the day cell data
   * @param startDate - contains the start date of the event
   * @param endDate - contains the end date of the event
   */
  editEvent(clickInfo, startDate, endDate) {
    this.dialogService
      .openDialog(EditCalendarEventDialog, {
        width: '500px',
        height: '400px',
        data: {
          id: +clickInfo.event.id,
          summary: clickInfo.event.title,
          startDate,
          endDate,
          allDay: clickInfo.event.allDay,
          calendar: clickInfo.event.extendedProps['calendar'],
          recurrencePatternType: clickInfo.event.extendedProps['recurrencePatternType'],
          monthDateStart: this.monthDateStart,
          monthDateEnd: this.monthDateEnd,
        },
      })
      .subscribe(event => {
        if (event) {
          // the following code checks if the repeat type is not 'does not repeat' type to open repeat statuses dialog
          if (clickInfo.event.extendedProps['recurrencePatternType'] != 1) {
            this.dialogService
              .openDialog(CalendarRepeatDialog, {
                width: '25vw',
                height: '43vh',
                data: {
                  accessTranslation: this.accessTranslation,
                  editMode: true,
                  allEvents: event.allDay
                    ? moment(event.startDate).format('DD/MM/YYYY') ==
                        moment(clickInfo.event.start).format('DD/MM/YYYY') &&
                      moment(event.endDate).format('DD/MM/YYYY') == moment(clickInfo.event.end).format('DD/MM/YYYY')
                    : true,
                },
              })
              .subscribe(flag => {
                if (flag) {
                  this.calendarService.editEvent(event, flag).subscribe({
                    next: res => {
                      this.calendarService.eventOperation.next(res.calendar);
                    },
                    error: error => {},
                  });
                }
              });
          }
          // the following code checks if the repeat type is 'does not repeat' type to edit the event without opening any dialog
          else {
            this.calendarService.editEvent(event).subscribe({
              next: res => {
                this.calendarService.eventOperation.next(res.calendar);
              },
              error: error => {},
            });
          }
        }
      });
  }

  /**
   * this method is responsible for deleting the event
   * @param clickInfo - contains day cell data
   */
  deleteEvent(clickInfo) {
    // the following code checks if the repeat type is not "does not repeat" type to open repeat dialog
    if (clickInfo.event.extendedProps['recurrencePatternType'] !== 1) {
      this.dialogService
        .openDialog(CalendarRepeatDialog, {
          width: '25vw',
          height: '43vh',
          data: {
            accessTranslation: this.accessTranslation,
            editMode: false,
            allEvents: true,
          },
        })
        .subscribe(flag => {
          if (flag) {
            this.calendarService.deleteEvent(+clickInfo.event.id, flag).subscribe({
              next: res => {
                this.calendarService.eventOperation.next(res.calendar);
              },
              error: error => {},
            });
          }
        });
    }
    // the following code checks if the repeat type is "does not repeat" type to open delete confirmation dialog without opening repeat dialog
    else {
      this.dialogService
        .openDialog(DeleteDialogComponent, {
          width: '25%',
          height: '30%',
          data: {
            title: 'event',
            nameToDelete: clickInfo.event.title,
            msg: 'delete-msg',
          },
        })
        .subscribe(data => {
          if (data) {
            this.calendarService.deleteEvent(+clickInfo.event.id).subscribe({
              next: res => {
                this.calendarService.eventOperation.next(res.calendar);
              },
              error: error => {},
            });
          }
        });
    }
  }
  /**
   * this method is responsible for adding the event
   * @param calendarApi - contains all calendar library method
   * @param startDate - the start date of the event
   * @param endDate - the end date of the event
   * @param selectInfo - contains day cell data
   */
  addEvent(calendarApi, startDate, endDate, selectInfo) {
    if (this.isCalendarManager && this.calendars?.myCalendar?.length == 0) {
      this.notifierService.showNotification(
        this.translate.instant(this.accessTranslation + '.you-must-create-a-calender-before-adding-an-event')
      );
      calendarApi.unselect();
      return;
    } else if (!this.isCalendarManager && this.calendars?.myCalendar?.length == 0) {
      this.notifierService.showNotification(
        this.translate.instant(this.accessTranslation + '.you-must-have-a-calender-before-adding-an-event')
      );
      // the following code is responsible for unselecting the day cell after the event is added
      calendarApi.unselect();
      return;
    }
    this.dialogService
      .openDialog(AddCalendarEventDialog, {
        width: '500px',
        height: '400px',
        data: {
          startDate,
          endDate,
          allDay: selectInfo.allDay,
          calendar:
            this.calendars.myCalendar.length !== 0 ? this.calendars.myCalendar[0] : this.calendars.companyCalendar[0],
          monthDateStart: this.monthDateStart,
          monthDateEnd: this.monthDateEnd,
        },
      })
      .subscribe(data => {
        if (data) {
          this.calendarService.addEvent(data, data.recurrencePatternType).subscribe({
            next: res => {
              this.calendarService.eventOperation.next(res.calendar);
              calendarApi.unselect();
            },
            error: error => {
              calendarApi.unselect();
            },
          });
          return;
        }
        calendarApi.unselect();
      });
  }

  /**
   * this method is responsible for viewing the event details by opening the details dialog
   * @param clickInfo - contains all day cell data and methods
   */
  viewEvent(clickInfo: EventClickArg) {
    const startDate = clickInfo.event.start;
    const endDate = new Date(clickInfo.event.end);
    endDate.setDate(endDate.getDate() - 1);
    this.dialogService
      .openDialog(ViewCalendarEventDialog, {
        width: '400px',
        height: '350px',
        data: {
          id: +clickInfo.event.id,
          title: clickInfo.event.title,
          startDate,
          endDate,
          allDay: clickInfo.event.allDay,
          calendar: clickInfo.event.extendedProps['calendar'],
          access: clickInfo.event.extendedProps['access'],
          recurrencePatternType: clickInfo.event.extendedProps['recurrencePatternType'],
        },
      })
      .subscribe(data => {
        if (data == 'delete') {
          this.deleteEvent(clickInfo);
        }
        if (data == 'edit') {
          this.editEvent(clickInfo, startDate, endDate);
        }
      });
  }
}
