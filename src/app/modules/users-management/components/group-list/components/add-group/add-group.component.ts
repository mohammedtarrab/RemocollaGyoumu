import { StepState } from '@angular/cdk/stepper';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Validators, UntypedFormBuilder, UntypedFormGroup, AbstractControl } from '@angular/forms';
import { MatStepper } from '@angular/material/stepper';
import { Router, ActivatedRoute } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { UsersManagementService } from 'src/app/modules/users-management/users-management.service';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
/**
 * the component that contains the form to add a new group
 */
@Component({
  selector: 'app-add-group',
  templateUrl: './add-group.component.html',
  styleUrls: ['./add-group.component.scss'],
})
export class AddGroupComponent implements OnInit {
  @Input('matStepperIcon') name: StepState;
  @ViewChild('stepper') stepper: MatStepper;
  formGroup: UntypedFormGroup;
  accessTranslation = availableRoutes.usersManagement + '.' + availableRoutes.groupList;
  isEditable: boolean = false;

  constructor(
    private fb: UntypedFormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private userManagementService: UsersManagementService,
    private notify: notifierService,
    private dialogService: DialogService
  ) {
    this.formGroup = fb.group({
      name: [null, [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.maxNotRequired]],
      description: [null, (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 1000)],
      color: ['#85e8d6'],
      role_id: [[]],
      user_id: [[]],
    });
  }

  ngOnInit(): void {}

  cancel() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }

  /**
   * this method is called when the user presses the save button to create a new group.
   */
  onSave() {
    let copyForm = this.fb.group({
      name: [null, [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.maxNotRequired]],
      description: [null],
      color: [null],
      role_id: [[]],
      user_id: [[]],
    });
    copyForm.patchValue(this.formGroup.value);
    const users = copyForm.get('user_id');
    const roles = copyForm.get('role_id');
    users.setValue(users.value.map(user => user.id));
    roles.setValue(roles.value.map(role => role.id));
    // this.dialogService
    //   .openDialog(GroupConfirmationMessageDialog, {
    //     size: 's',
    //     data: {
    //       type: 'add',
    //       accessTranslation: this.accessTranslation,
    //     },
    //   })
    //   .subscribe((res: boolean) => {
    //     if (res) {

    //     }
    //   });
    this.userManagementService.addGroup(copyForm.value).subscribe({
      next: res => {
        this.notify.showNotification(res.message, 'success');
        this.router.navigate(['../'], { relativeTo: this.route });
      },
    });
  }

  /**
   * this method is called when the user presses the back return to the previous step.
   */
  onBack() {
    this.isEditable = true;
    setTimeout(() => {
      this.stepper.previous();
      this.isEditable = false;
    }, 500);
  }
}
