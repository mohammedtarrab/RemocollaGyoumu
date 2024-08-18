import { Component, Input, OnInit } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { Entry } from '../../../interfaces/entry.interface';
import { DashboardService } from '../../../services/dashboard.service';
import { DashboardEntryDialog } from '../../dialogs/dashboard-entry/dashboard-entry.dialog';
import { Task } from '../../../interfaces/task.interface';
import * as moment from 'moment';
import { TranslateService } from '@ngx-translate/core';
import { ChangeTaskComponent } from '../../dialogs/change-task/change-task.component';

@Component({
  selector: 'app-entry',
  templateUrl: './entry.component.html',
  styleUrls: ['./entry.component.scss'],
})
export class EntryComponent implements OnInit {
  @Input('entryData') entryData: Entry;
  @Input('tasks') tasks: Task[];
  @Input('projects') projects: any[];
  canChangeTask: boolean = true;
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsDashboard;
  entryStatus = ['administration', 'research', 'development'];

  constructor(
    private dashboardService: DashboardService,
    public dialog: DialogService,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    console.log(this.entryData);
  }

  deleteEntry() {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '40%',
        height: '30%',
        data: { title: 'entry', nameToDelete: this.entryData.title, msg: 'delete-msg' },
      })
      .subscribe((result: string) => {
        if (result === 'delete') {
          this.dashboardService.deleteEntry(this.entryData.id).subscribe({
            complete: () => {
              this.dashboardService.entryId.next({ id: this.entryData.id, type: 'delete' });
            },
          });
        }
      });
  }

  updateEntryDetails(entry: Entry) {
    this.dialog
      .openDialog(DashboardEntryDialog, {
        width: '40vw',
        height: '75vh',
        data: { entryData: entry, editMode: true, tasks: this.tasks, projects: this.projects },
      })
      .subscribe((updatedEntryData: Entry) => {
        if (updatedEntryData) {
          this.dashboardService.updateEntry(entry.id, updatedEntryData).subscribe(res => {
            this.dashboardService.entryId.next({ id: entry.id, type: 'update', updatedData: res.data });
          });
        }
      });
  }
  showEntryDetails() {
    this.dialog
      .openDialog(DashboardEntryDialog, {
        width: '40vw',
        height: '75vh',
        data: { entryData: this.entryData, editMode: false, tasks: this.tasks, projects: this.projects },
      })
      .subscribe((updatedEntryData: Entry) => {
        if (updatedEntryData) {
          this.dashboardService.updateEntry(this.entryData.id, updatedEntryData).subscribe(res => {
            this.dashboardService.entryId.next({ id: this.entryData.id, type: 'update', updatedData: res.data });
          });
        }
      });
  }
  getFormattedDate(date) {
    let formattedDate = moment(date).format('DD-MMM');
    if (this.translate.currentLang == 'jp') {
      moment.locale('ja');
      formattedDate = formattedDate.split('-')[0] + '日' + '-' + formattedDate.split('-')[1];
    } else {
      moment.locale('en');
    }
    return formattedDate;
  }
  showActionChangeTask($event) {
    $event.stopPropagation();
    $event.preventDefault();
  }
  changeTask() {
    this.dialog
      .openDialog(ChangeTaskComponent, {
        width: '400px',
        height: '220px',
        data: {
          accessTranslation: this.accessTranslation,
          projectId: this.entryData.project.id,
          taskId: this.entryData.task.id,
          entryId: this.entryData.id,
          entryData: this.entryData,
        },
      })
      .subscribe(res => {
        this.entryData.task = res.task;
        this.canChangeTask = res.can_change_task;
      });
  }
}
