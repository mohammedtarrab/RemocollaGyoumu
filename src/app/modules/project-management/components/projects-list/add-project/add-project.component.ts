import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { M23ListsService } from '../../../services/m23-lists.service';
import { Router } from '@angular/router';
import { projectColors } from '../../../shared/constants/project-colors';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { DatePipe, Location } from '@angular/common';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';

@Component({
  selector: 'app-add-project',
  templateUrl: './add-project.component.html',
  styleUrls: ['./add-project.component.scss'],
  providers: [DatePipe],
})
export class AddProjectComponent implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsList;
  addProjectFormGroup: UntypedFormGroup;
  members = [];
  selectedList = [];
  colors = projectColors;
  sales: { id: number; saleName: string }[];
  constructor(
    private fb: UntypedFormBuilder,
    private m23ListsService: M23ListsService,
    private route: Router,
    private datePipe: DatePipe,
    public location: Location
  ) {
    this.initFormGroup();
  }

  ngOnInit(): void {}

  private initFormGroup() {
    this.addProjectFormGroup = this.fb.group({
      name: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          control => FieldLengthValidator.maxNotRequired(control, 30),
        ],
      ],
      color: [''],
      start: [null, [Validators.required]],
      end: [null, [Validators.required]],
      description: [null, [control => FieldLengthValidator.maxNotRequired(control, 50)]],
      projectManager: [null],
      employeeIds: [[], [Validators.required]],
    });

    this.addProjectFormGroup.get('employeeIds').valueChanges.subscribe(v => {
      const applyRequired = v.length > 0 ? true : false;
      if (applyRequired) this.addProjectFormGroup.get('projectManager').addValidators([Validators.required]);
      else {
        this.addProjectFormGroup.get('projectManager').removeValidators([Validators.required]);
      }
      this.addProjectFormGroup.get('projectManager').updateValueAndValidity();
    });
  }

  get getSelectedMembers() {
    return this.members.filter(member => member.selected);
  }

  addNewProject() {
    const formValue = {
      ...this.addProjectFormGroup.value,
      start: this.datePipe.transform(this.addProjectFormGroup.value.start, 'yyyy-MM-dd'),
      end: this.datePipe.transform(this.addProjectFormGroup.value.end, 'yyyy-MM-dd'),
    };

    this.m23ListsService.addNewProject(formValue).subscribe({
      complete: () => {
        this.route.navigateByUrl('layout/projects-management/projects-list');
      },
    });
  }

  onSelectedListChange(selectedList) {
    const projectManager = this.addProjectFormGroup.get('projectManager');
    let managerIsSelected = false;
    this.selectedList = selectedList;
    let employeeIds = selectedList.map(employee => {
      if (projectManager.value === employee.id) managerIsSelected = true;
      return employee.id;
    });
    if (!managerIsSelected) projectManager.setValue(null);
    this.addProjectFormGroup.get('employeeIds').setValue(employeeIds);
  }
}
