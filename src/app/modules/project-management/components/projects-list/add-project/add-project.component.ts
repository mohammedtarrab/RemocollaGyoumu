import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { M23ListsService } from '../../../services/m23-lists.service';
import { Router } from '@angular/router';
import { projectColors } from '../../../shared/constants/project-colors';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { DatePipe, Location } from '@angular/common';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { MultiSelectSearchListComponent } from 'src/app/shared/components/multi-select-search-list/multi-select-search-list.component';

@Component({
  selector: 'app-add-project',
  templateUrl: './add-project.component.html',
  styleUrls: ['./add-project.component.scss'],
  providers: [DatePipe],
})
export class AddProjectComponent implements AfterViewInit, OnInit {
  @ViewChild('multiSelect') multiSelectComponent: MultiSelectSearchListComponent;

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
  ) {}

  ngOnInit(): void {
    this.selectedList = [];
    this.initFormGroup();
  }
  ngAfterViewInit(): void {
    // Ensure the view and child component are initialized
    this.multiSelectComponent.selectedList.emit([]);
  }
  private initFormGroup() {
    this.addProjectFormGroup = this.fb.group({
      name: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          control => FieldLengthValidator.maxNotRequired(control, 50),
        ],
      ],
      color: [''],
      start: [null, [Validators.required]],
      end: [null, [Validators.required]],
      description: [null, [control => FieldLengthValidator.maxNotRequired(control, 200)]],
      projectManager: [null],
      employeeIds: [[], [Validators.required]],
    });

    this.addProjectFormGroup.get('employeeIds').valueChanges.subscribe(v => {
      const applyRequired =
        v.length > 0 || this.addProjectFormGroup.get('projectManager').value === null ? true : false;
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
    const nameControl = this.addProjectFormGroup.get('name');
    if (nameControl) {
      let nameValue = nameControl.value;
      nameValue = nameValue.replace(/\s+/g, ' ').trim();
      nameControl.setValue(nameValue);
    }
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

  onSelectedListChange(selectedList): void {
    this.selectedList = selectedList;
    const projectManagerControl = this.addProjectFormGroup.get('projectManager');
    const employeeIds = selectedList.map(employee => employee.id);
    const isManagerSelected = employeeIds.includes(projectManagerControl?.value);

    // Reset project manager if they are no longer in the selected list
    if (!isManagerSelected) {
      projectManagerControl?.reset();
    }

    // Update the employeeIds control with the new list
    this.addProjectFormGroup.patchValue({ employeeIds });
  }
}
