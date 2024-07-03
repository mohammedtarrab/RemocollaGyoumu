import { Component, OnDestroy, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { M23ListsService } from '../../../services/m23-lists.service';
import { ActivatedRoute, Router } from '@angular/router';
import { projectColors } from '../../../shared/constants/project-colors';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { DatePipe } from '@angular/common';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { CharterService } from '../../../services/charter.service';
import { DatesComparison } from 'src/app/shared/validators/date.validator';
/** Component for handling add new project (Customer and Company) */
@Component({
  selector: 'app-add-project',
  templateUrl: './add-project.component.html',
  styleUrls: ['./add-project.component.scss'],
  providers: [DatePipe],
})
export class AddProjectComponent implements OnInit, OnDestroy {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsList;
  addProjectFormGroup: UntypedFormGroup;
  colors = projectColors;
  saleId: number;
  sales: { id: number; saleName: string }[];

  constructor(
    private fb: UntypedFormBuilder,
    private m23ListsService: M23ListsService,
    private datePipe: DatePipe,
    private router: Router,
    private route: ActivatedRoute,
    public location: Location,
    public charterService: CharterService
  ) {
    this.initFormGroup();
    this.saleId = +route.snapshot.params['id'];
  }

  ngOnInit(): void {
    // get customer project name from the list using router state like breadcrumbs
    if (this.location.getState()['customerProjectName']) {
      this.addProjectFormGroup.get('name').setValue(this.location.getState()['customerProjectName']);
      this.addProjectFormGroup.get('name').disable();
    }
  }

  private initFormGroup() {
    this.addProjectFormGroup = this.fb.group(
      {
        name: [
          null,
          [
            Validators.required,
            WhiteSpaceValidator.noWhiteSpace,
            (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 20),
          ],
        ],
        color: ['', [Validators.required]],
        start: [null, [Validators.required]],
        end: [null, [Validators.required]],
        projectManager: this.fb.group({
          id: [null, [Validators.required]],
          role: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 20)]],
          responsibilities: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100)]],
          tecris: [false, Validators.required],
        }),
        description: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100)]],
        teamMembers: [[]],
      },
      /** This is a shared date comparison for compare the start-end date validations */
      {
        validator: DatesComparison('start', 'end', 'project_date_validation'),
      }
    );
  }

  /** Save the changes after click on save button */
  addNewProject() {
    const formValue = {
      ...this.addProjectFormGroup.value,
      name: this.location.getState()['customerProjectName'] || this.addProjectFormGroup.value.name,
      projectManager: {
        ...this.addProjectFormGroup.value['projectManager'],
        id: this.addProjectFormGroup.value['projectManager'].id,
      },
      /** Date pipe is used for cut the time zone value by changing the shape of date to receive it from Endpoint */
      start: this.datePipe.transform(this.addProjectFormGroup.value.start, 'yyyy-MM-dd'),
      end: this.datePipe.transform(this.addProjectFormGroup.value.end, 'yyyy-MM-dd'),
    };
    this.m23ListsService.addNewProject(formValue, this.saleId).subscribe({
      complete: () => {
        /** If the project add is a Customer project then navigate to customer-projects-list 
            Else the project add is a Company project then navigate to projects-list */
        if (this.saleId) this.router.navigateByUrl('layout/projects-management/customer-projects-list');
        else this.router.navigateByUrl('layout/projects-management/projects-list');
      },
    });
  }

  cancel() {
    /** Note that the cancelation route in Adding new Customer projects need to step 
        of cancelation (cause the route has id like this "add-project/232") */
    this.saleId
      ? this.router.navigate(['../../'], { relativeTo: this.route })
      : this.router.navigate(['../'], { relativeTo: this.route });
  }

  /** Clears the selected members when destory and navigate away from add new project page */
  ngOnDestroy(): void {
    this.charterService?.membersMapIds?.clear();
  }
}
