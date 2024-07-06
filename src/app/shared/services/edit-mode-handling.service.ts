import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
/** Handles the edit mode usually used in parents components */
@Injectable({
  providedIn: 'root',
})
export class EditModeHandlingService {
  globalEditMode = new BehaviorSubject<string | null>(null);
  setPageEditMode(pageName: string) {
    this.globalEditMode.next(pageName);
  }
}
