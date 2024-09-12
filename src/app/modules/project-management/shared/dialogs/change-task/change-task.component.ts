import { Component, Inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, UntypedFormControl, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
@Component({
  selector: 'app-change-task',
  templateUrl: './change-task.component.html',
  styleUrls: ['./change-task.component.scss'],
})
export class ChangeTaskComponent implements OnInit {
  public changeTaskIdFormGroup: FormGroup;
  currentTask: any;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<ChangeTaskComponent>,
    private fb: FormBuilder,
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}
  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormControl();
  }
  initFormGroup() {
    this.changeTaskIdFormGroup = this.fb.group({
      taskId: [null, [Validators.required]],
    });
  }

  public get getTaskIdControl(): FormControl {
    return this.changeTaskIdFormGroup.get('taskId') as FormControl;
  }

  updateFormControl() {
    this.changeTaskIdFormGroup.patchValue({ taskId: this.data?.taskId || null });
    this.currentTask = { ...(this.data.taskDetail || {}) };
  }
  changeTask(): Observable<any> {
    const task = {
      taskId: this.changeTaskIdFormGroup.value.taskId,
      entryId: this.data.entryId,
    };
    const url = this.apiEndpointsService.createUrl(
      `project-management/entry/change-entry-task/${this.data.entryId}/${this.changeTaskIdFormGroup.value.taskId}`
    );
    return this.apiHttpService.put(url);
  }
  save() {
    this.changeTask().subscribe(res => {
      this.dialogRef.close(res);
    });
  }
  cancel() {
    this.dialogRef.close();
  }
  requestApi() {}
}
