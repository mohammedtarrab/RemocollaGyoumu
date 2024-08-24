import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { DashboardService } from '../../../services/dashboard.service';
import { M23SharedService } from '../../../services/m23-shared.service';
import { taskStatuses } from '../../constants/task-statuses';
import { CharterService } from '../../../services/charter.service';
import { EvaluateTaskDialog } from '../../dialogs/evaluate-task/evaluate-task.dialog';
import { TaskPriorities } from '../../constants/task-priorities';
import { ActivatedRoute, Router } from '@angular/router';
import { ChangeAssignedMemberDialog } from '../../dialogs/change-assigned-member/change-assigned-member.dialog';
import { TranslateService } from '@ngx-translate/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.scss'],
})
export class TaskComponent implements OnInit {
  @Input('userShow')
  userShow: boolean = false;
  @Input('openTaskDetailsFn') openTaskDetailsFn;
  @Input('isClosedProject') isClosedProject: boolean;
  @Output('taskId') taskId = new EventEmitter<{ id: number; type: string }>();
  @Input('taskData') taskData: any;
  isDashboardPage = false;
  taskPriorities = TaskPriorities;
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsDashboard;
  taskStatuses = taskStatuses;
  isNotDashboardPage = false;
  rateForm: FormGroup;

  constructor(
    private dialog: DialogService,
    private dashboardService: DashboardService,
    private m23SharedService: M23SharedService,
    public charterService: CharterService,
    private route: ActivatedRoute,
    private router: Router,
    public translate: TranslateService,
    public fb: FormBuilder
  ) {
    this.isNotDashboardPage = route.snapshot.url.toString() ? true : false;
    this.translate.currentLang;
  }

  ngOnInit(): void {}
  showMoreActions(event: Event) {
    event.stopPropagation();
    event.preventDefault();
  }
  deleteTask() {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '500px',
        height: '200px',
        data: { title: 'task', nameToDelete: this.taskData.name, msg: 'delete-msg' },
      })
      .subscribe((result: string) => {
        if (result === 'delete') {
          this.dashboardService.deleteTask(this.taskData.id).subscribe(res => {
            this.taskId.emit({ id: this.taskData.id, type: 'delete' });
          });
        }
      });
  }

  changeTaskStatus(status: { name: string; value: number }) {
    // const index = this.taskStatuses.findIndex(s => {
    //   return s.name === status;
    // });
    // if (index !== -1)
    this.m23SharedService.changeTaskStatus(status.value, this.taskData.id).subscribe({
      complete: () => {
        if (status.name === 'accepted') this.taskData.canEvaluate = true;
        else this.taskData.canEvaluate = false;
        this.taskData.status = status.value;
      },
    });
  }

  evaluateTask() {
    this.dialog
      .openDialog(EvaluateTaskDialog, {
        width: '40%',
        height: '50%',
        data: { taskData: this.taskData },
      })
      .subscribe((evaluatingValue: { quality: number; productivity: number }) => {
        if (evaluatingValue?.quality && evaluatingValue?.productivity) {
          this.m23SharedService.evaluateTask(this.taskData.id, evaluatingValue).subscribe(res => {
            this.taskData.quality = res.data.quality;
            this.taskData.productivity = res.data.productivity;
          });
        }
      });
  }

  changeAssignedMember() {
    this.dialog
      .openDialog(ChangeAssignedMemberDialog, {
        width: '400px',
        height: '220px',
        data: {
          taskData: this.taskData,
          accessTranslation: this.accessTranslation,
        },
      })
      .subscribe(employee => {
        if (employee) {
          this.taskData.employee = employee;
        }
      });
  }
}
