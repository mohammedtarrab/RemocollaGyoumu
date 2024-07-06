import { NoopScrollStrategy } from '@angular/cdk/overlay';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
/** Notification menu for view the app notification at the navbar */
/** Not implemented from back yet! */
@Component({
  selector: 'app-notification-menu',
  templateUrl: './notification-menu.component.html',
  styleUrls: ['./notification-menu.component.scss'],
})
export class NotificationMenuComponent implements OnInit {
  @ViewChild('notDialog') notificationDialog;
  constructor(private dialog: MatDialog) {}

  ngOnInit(): void {}

  openDialog() {
    this.dialog.open(this.notificationDialog, {
      width: '400px',
      height: '85vh',
      position: {
        top: '80px',
        right: '70px',
      },
      backdropClass: 'notification-backdrop',
      scrollStrategy: new NoopScrollStrategy(),
    });
  }
}
