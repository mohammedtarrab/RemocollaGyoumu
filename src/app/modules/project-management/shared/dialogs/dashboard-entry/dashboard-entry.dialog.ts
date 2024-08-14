import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Entry } from '../../../interfaces/entry.interface';
import { Task } from '../../../interfaces/task.interface';
import { entryStatuses } from '../../constants/entry-statuses';
import { Router } from '@angular/router';
import { DashboardService } from '../../../services/dashboard.service';

@Component({
  selector: 'dashboard-entry-dialog-user',
  templateUrl: './dashboard-entry.dialog.html',
  styleUrls: ['./dashboard-entry.dialog.scss'],
})
export class DashboardEntryDialog implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsDashboard;
  dashboardEntryFormGroup: UntypedFormGroup;
  editMode: boolean;
  entryData: Entry;
  tasks: any[];
  projects: any[];
  entryStatuses = entryStatuses;
  preventEdit = false;
  loading = false;

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public data: { entryData: Entry; editMode: boolean; tasks: Task[]; projects: any[] },
    public dialogRef: MatDialogRef<DashboardEntryDialog>,
    private fb: UntypedFormBuilder,
    private dashboardService: DashboardService,
    router: Router
  ) {
    const url: string = router.url.toString();
    this.preventEdit = !url.includes('dashboard');
  }

  ngOnInit(): void {
    this.entryData = this.data.entryData;
    this.editMode = this.data.editMode;
    // this.tasks = this.data.tasks;
    this.projects = this.data.projects;
    this.initFormGroup();
  }

  moveToEditEntry() {
    this.getProjectTasks(this.entryData.project.id);
    this.editMode = true;
  }

  getProjectTasks(projectId: number) {
    this.loading = true;
    this.tasks = [];
    this.dashboardService.getMemberTasks(projectId).subscribe(res => {
      this.tasks = res.data;
      this.loading = false;
    });
  }

  onChangeProject(projectId) {
    this.getProjectTasks(projectId);
  }

  private initFormGroup() {
    this.dashboardEntryFormGroup = this.fb.group({
      title: ['', [Validators.required]],
      type: ['', [Validators.required]],
      taskId: ['', [Validators.required]],
      projectId: ['', [Validators.required]],
      entryLink: [''],
      description: [''],
    });
    this.dashboardEntryFormGroup.patchValue({
      ...this.data.entryData,
      taskId: this.entryData.task.id,
      projectId: this.entryData.project.id,
    });
  }

  getFormControl(title: string): UntypedFormControl {
    return this.dashboardEntryFormGroup.get(title) as UntypedFormControl;
  }
}
