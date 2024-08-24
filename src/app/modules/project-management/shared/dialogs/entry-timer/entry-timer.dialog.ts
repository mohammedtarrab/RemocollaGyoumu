import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { entryStatuses } from '../../constants/entry-statuses';
import { DashboardService } from '../../../services/dashboard.service';
import { CustomLoaderService } from 'src/app/shared/services/custom-loader.service';
import { Subscription } from 'rxjs';
import { M23SharedService } from '../../../services/m23-shared.service';

@Component({
  selector: 'entry-timer-dialog-user',
  templateUrl: './entry-timer.dialog.html',
  styleUrls: ['./entry-timer.dialog.scss'],
  providers: [CustomLoaderService],
})
export class EntryTimerDialog implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsDashboard;
  entryTimerFormGroup: UntypedFormGroup;
  entryStatuses = entryStatuses;
  sub$: Subscription;
  isLoading = false;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<EntryTimerDialog>,
    private fb: UntypedFormBuilder,
    private dashboardService: DashboardService,
    private customLoaderService: CustomLoaderService,
    public m23SharedService: M23SharedService
  ) {
    dialogRef.disableClose = true;
    data.tasks = [];
  }

  ngOnInit(): void {
    this.initFormGroup();
    this.sub$ = this.customLoaderService.loading$.subscribe(loading => {
      this.isLoading = loading;
    });
  }

  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }

  cancel() {
    this.dialogRef.close();
  }

  private initFormGroup() {
    this.entryTimerFormGroup = this.fb.group({
      name: [null, Validators.required],
      type: [3, Validators.required],
      from: [null, Validators.required],
      to: [null, Validators.required],
      taskId: [null, Validators.required],
      projectId: [null, Validators.required],
      description: [null],
      entryLink: [null],
    });

    if (this.data) {
      const from = this.getFormControl('from');
      const to = this.getFormControl('to');
      from.setValue(this.data.from);
      from.disable();
      to.setValue(this.data.to);
      to.disable();
    }
  }

  getFormControl(name: string): UntypedFormControl {
    return this.entryTimerFormGroup.get(name) as UntypedFormControl;
  }

  getProjectTasks(projectId: any) {
    this.customLoaderService.showLoader();
    this.data.tasks = [];
    this.getFormControl('taskId').setValue(null);
    this.getFormControl('taskId').markAsUntouched();
    this.dashboardService.getMemberTasks(projectId.id).subscribe(res => {
      this.customLoaderService.hideLoader();
      this.data.tasks = res.data;
    });
  }

  save(){
    this.m23SharedService.saveEntry(this.entryTimerFormGroup.value).subscribe(() => {
     this.dialogRef.close(true);
    });
  }
}
