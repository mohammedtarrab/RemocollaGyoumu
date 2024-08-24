import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { Entry } from '../interfaces/entry.interface';

@Injectable({ providedIn: 'root' })
export class M23SharedService {
  newTimerEntry = new BehaviorSubject<Entry>(null);
  constructor(private apiHttpService: ApiHttpService, private apiEndpointsService: ApiEndpointsService) {}

  changeTaskStatus(status: number, id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'task',
      'change-status-task',
      id,
    ]);
    return this.apiHttpService.post(url, { status });
  }

  // startTimer() {
  //   const url = this.apiEndpointsService.createUrl('project-management/timer/from');
  //   return this.apiHttpService.get(url);
  // }

  // stopTimer() {
  //   const url = this.apiEndpointsService.createUrl('project-management/timer/to');
  //   return this.apiHttpService.get(url);
  // }

  // cancelTimer() {
  //   const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['timer', 'cancel']);
  //   return this.apiHttpService.get(url);
  // }

  saveEntry(entry) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['entry']);
    return this.apiHttpService.post(url, entry).pipe(
      map(res => {
        if (res) this.newTimerEntry.next(res);
        return res;
      })
    );
  }
  
  //! We'll use it in the Next Versions.
  // getStartTimerTimer() {
  //   const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', ['timer', 'last-from']);
  //   return this.apiHttpService.get(url);
  // }

  evaluateTask(taskId: number, evaluatingValue: { quality: number; productivity: number }) {
    // TODO: evaluating on half star values
    const url = this.apiEndpointsService.createUrlWithPathVariables('project-management', [
      'task',
      'evaluate-task',
      taskId,
    ]);
    return this.apiHttpService.post(url, evaluatingValue);
  }
}
