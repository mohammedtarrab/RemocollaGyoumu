import { NgModule } from '@angular/core';
import { CalendarRepeatDialog } from './shared/dialogs/calendar-repeat/calendar-repeat.dialog';
  
import { EditCalendarDialog } from './shared/dialogs/edit-calendar/edit-calendar.dialog';

import { AddCalendarDialog } from './shared/dialogs/add-calendar/add-calendar.dialog';

import { SharedModule } from 'src/app/shared/shared.module';
import { CalendarRoutingModule } from './calendar-routing.module';
import { CalendarComponent } from './components/calendar.component';
import { FullCalendarModule } from '@fullcalendar/angular';
import { ViewCalendarEventDialog } from './shared/dialogs/view-calendar-event/view-calendar-event.dialog';
import { AddCalendarEventDialog } from './shared/dialogs/add-calendar-event/add-calendar-event.dialog';
import { EditCalendarEventDialog } from './shared/dialogs/edit-calendar-event/edit-calendar-event.dialog';
import { CalendarSidebarComponent } from './components/calendar-sidebar/calendar-sidebar.component';
@NgModule({
  declarations: [ CalendarRepeatDialog,
    EditCalendarDialog,
    CalendarRepeatDialog,
    AddCalendarDialog,
    CalendarComponent,
    ViewCalendarEventDialog,
    AddCalendarEventDialog,
    EditCalendarEventDialog,
    CalendarSidebarComponent,
  ],
  imports: [SharedModule, CalendarRoutingModule, FullCalendarModule],
  exports: [],
})
export class CalendarModule {}
