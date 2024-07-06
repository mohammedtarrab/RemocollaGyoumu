import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NotifierComponent } from './notifier.component';
/**
 * Service to dealing with show/dismiss the notifier snackbar
 */

//! Snackbar Colors Are:
// success => Green
// warning => Yellow
// error => Red
// info => Blue
@Injectable({
  providedIn: 'root',
})
export class notifierService {
  constructor(private snakeBar?: MatSnackBar) {}

  showNotification(displayedMessage: string, status: string = 'warning', isDuration = true) {
    if (isDuration) {
      this.snakeBar.openFromComponent(NotifierComponent, {
        data: {
          message: displayedMessage,
          warn: status == 'warning',
        },
        duration: 5000,
        horizontalPosition: 'center',
        verticalPosition: 'bottom',
        panelClass: [status + '-snackbar'],
      });
    } else {
      this.snakeBar.openFromComponent(NotifierComponent, {
        data: {
          message: displayedMessage,
          warn: status == 'warning',
        },
        horizontalPosition: 'center',
        verticalPosition: 'bottom',
        panelClass: [status + '-snackbar'],
      });
    }
  }

  dismiss() {
    this.snakeBar.dismiss();
  }
}
