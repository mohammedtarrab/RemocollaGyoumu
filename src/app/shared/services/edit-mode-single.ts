import { TranslateService } from '@ngx-translate/core';
import { Component, ElementRef } from '@angular/core';
import { notifierService } from '../components/notifier/notifier.service';
import { UntypedFormArray } from '@angular/forms';
import { of, delay, Subscription } from 'rxjs';
/** Used for handle some used functions and logic with edit mode to avoid write it in many places */
@Component({
  selector: 'edit-single-ton',
  template: '',
  styles: [],
})
export class EditModeSingleTon {
  currentCardOpened: string = '';
  private subscription: Subscription;

  constructor(
    private notify: notifierService,
    private translate: TranslateService
  ) {}

  openEditMode(cardName: string) {
    if (this.currentCardOpened) {
      this.notify.showNotification(this.translate.instant('notification.already-edit-opened'));
      return;
    }
    this.currentCardOpened = cardName;
  }

  closeEditMode() {
    this.currentCardOpened = '';
  }

  scrollToBottom(container: ElementRef<any>) {
    try {
      container.nativeElement.scrollTop = container.nativeElement.scrollHeight;
    } catch (err) {}
  }

  checkValueUnique(array: UntypedFormArray, field: string) {
    let mapValue = new Map();
    array.controls.forEach(control => {
      let prop = control.get(field);
      const propValue = prop.value.trim();

      if (propValue) {
        if (mapValue.get(propValue)) {
          prop.setErrors({ shouldUnique: true });
          prop.markAsTouched();
        }
        if (!mapValue.get(propValue) && prop.hasError('shouldUnique')) {
          prop.setErrors({ shouldUnique: null });
          prop.updateValueAndValidity();
        }
      }
      mapValue.set(propValue, true);
    });
  }

  typing(array: UntypedFormArray, field: string) {
    this.subscription?.unsubscribe();
    this.subscription = of(1)
      .pipe(delay(200))
      .subscribe(v => {
        this.checkValueUnique(array, field);
      });
  }
}
