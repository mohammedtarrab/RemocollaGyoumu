import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import * as moment from 'moment';
import 'moment-timezone';
@Injectable({
  providedIn: 'root',
})
/**
 * this service contains all API methods
 */
export class CalendarService {
  accessTranslation = availableRoutes.calendar + '.' + availableRoutes.calendar;
  // this observable contains the calendar with all its event that is retrieved from the backend and it in calendar sidebar to update the calendar object after adding , updating or deleting an event
  eventOperation = new BehaviorSubject<any>(null);
  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService,
    private notifierService: notifierService,
    private translate: TranslateService
  ) {}
  /**
   * this method is responsible for checking event repeat type and  update the url based on the repeat type
   * @param url - the backend API endpoint
   * @param recurrencePatternType - the event repeat type
   */
  checkEventRepeatType(url: string, recurrencePatternType) {
    switch (recurrencePatternType) {
      case 1:
        url += '/does-not-repeat';
        break;
      case 2:
        url += '/daily';
        break;
      case 3:
        url += '/weekly';
        break;
      case 4:
        url += '/monthly-on-same-date';
        break;
      case 5:
        url += '/monthly-on-first-week';
        break;
      case 6:
        url += '/monthly-on-second-week';
        break;
      case 7:
        url += '/monthly-on-third-week';
        break;
      case 8:
        url += '/monthly-on-fourth-week';
        break;
      case 9:
        url += '/monthly-on-last-week';
        break;
      case 10:
        url += '/annually';
        break;
      default:
        break;
    }
    return url;
  }

  /**
   * this method is responsible for getting all calendars that belong to the user based on his permissions
   */
  getCalendars() {
    const url = this.apiEndpointsService.createUrl('calendar');
    return this.apiHttpService.get(url);
  }
  /**
   * this method is responsible for adding personal calendar or employee calendar based on the user's permissions
   * @param data - contains calendar data like color,etc...
   */
  addCalendar(data) {
    const url = this.apiEndpointsService.createUrl('calendar/create');
    return this.apiHttpService.post(url, data);
  }
  /**
   * this method is responsible for deleting calendar by passing its id
   * @param id - calendar id
   */
  deleteCalendar(id) {
    const url = this.apiEndpointsService.createUrl(`calendar/delete/${id}`);
    return this.apiHttpService.delete(url);
  }
  /**
   * this method is responsible for editing the calendar
   * @param data - contains color of the calendar
   */
  editCalendar(data) {
    const url = this.apiEndpointsService.createUrl(`calendar/update/${data.id}`);
    return this.apiHttpService.put(url, data);
  }
  /**
   * this method is responsible for selecting the calendar by passing an array of all the selected calendars ids and send it to the backend to respond with the selected calendars and all its events
   * @param data - array of the selected calendars ids
   */
  selectCalendar(data) {
    let url = this.apiEndpointsService.createUrl(`calendar?calendarsIDs[]=${data[0]}`);
    for (let i = 1; i < data.length; i++) {
      url += `&calendarsIDs[]=${data[i]}`;
    }
    return this.apiHttpService.get(url);
  }

  /**
   * this method is responsible for adding an event by passing its data and repeat type
   * @param data - contains event data (event name, event date, etc...)
   * @param recurrencePatternType - the event repeat type
   */
  addEvent(data, recurrencePatternType) {
    let url = this.apiEndpointsService.createUrlWithPathVariables('calendar', ['create', 'event']);
    this.notifierService.showNotification(this.translate.instant(this.accessTranslation + '.saving'), 'info', false);
    return this.apiHttpService.post(this.checkEventRepeatType(url, recurrencePatternType), data);
  }
  /**
   * this method is responsible for updating the event by passing the new data and the repeat type flag
   * @param data - contains event new data
   * @param flag - repeat operation (this event , this and following events , all events)
   */
  editEvent(data, flag?) {
    let url = this.apiEndpointsService.createUrlWithPathVariables('calendar', ['update', 'event', data.id]);
    url = this.checkEventRepeatType(url, data.recurrencePatternType);
    if (flag) {
      url += `?flag=${flag}`;
    }
    this.notifierService.showNotification(this.translate.instant(this.accessTranslation + '.updating'), 'info', false);
    return this.apiHttpService.put(url, { ...data });
  }
  /**
   * this method is responsible for deleting the event by passing its id
   * @param id - event id
   * @param flag - repeat operation (this event , this and following events , all events)
   */
  deleteEvent(id, flag?) {
    let url = this.apiEndpointsService.createUrlWithPathVariables('calendar', ['delete', 'event', id]);
    if (flag) {
      url += `?flag=${flag}`;
    }
    this.notifierService.showNotification(this.translate.instant(this.accessTranslation + '.deleting'), 'info', false);
    return this.apiHttpService.delete(url);
  }
}
