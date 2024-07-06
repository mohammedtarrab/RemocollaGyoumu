import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { TranslateService } from '@ngx-translate/core';
import * as moment from 'moment';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { getRepeatTypeFunction } from '../../functions/getRepeatTypeFunction';

@Component({
  selector: 'view-calendar-event-dialog-user',
  templateUrl: './view-calendar-event.dialog.html',
  styleUrls: ['./view-calendar-event.dialog.scss'],
})
export class ViewCalendarEventDialog implements OnInit {
  accessTranslation = availableRoutes.calendar + '.' + availableRoutes.calendar;
  repeatType: string;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<ViewCalendarEventDialog>,
    public translate: TranslateService
  ) {}
  ngOnInit(): void {
    this.repeatType = getRepeatTypeFunction(this.data.recurrencePatternType);
  }

  cancel() {
    this.dialogRef.close();
  }

  delete() {
    this.dialogRef.close('delete');
  }
  edit() {
    this.dialogRef.close('edit');
  }
  getDate(date) {
    moment.locale('en-GB');
    return moment(date).format('yyyy-MM-DD');
  }
}
