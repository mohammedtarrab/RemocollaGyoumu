import { NoopScrollStrategy } from '@angular/cdk/overlay';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { ChangePasswordDialogComponent } from 'src/app/shared/components/change-password-dialog/change-password-dialog.component';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { ValidationHandlerService } from 'src/app/shared/services/validation-handler.service';
import { emailValidator } from 'src/app/shared/validators/email.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { UsersManagementService } from '../../../../users-management/users-management.service';
import { GroupListData } from '../../../shared/interfaces/group-list-data.interface';
import { Role } from '../../../shared/interfaces/role.interface';
import { User } from '../../../shared/interfaces/user.interface';
import { User as UserClass } from '../../../../../core/classes/user.class';
import { NumberValidator } from 'src/app/shared/validators/must-number';
/**
 * This class is responsible for Add new user/Edit existing user.
 */
@Component({
  selector: 'app-add-new-user',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss'],
})
export class UserFormComponent implements OnInit {
  public accessTranslation =
    availableRoutes.usersManagement + '.' + availableRoutes.usersList + '.' + availableRoutes.add;
  userForm: UntypedFormGroup;
  userName: string = '';
  hide: boolean = true;
  editMode: boolean = false;
  allRoles: Role[] = [];
  allGroups: GroupListData[] = [];
  selectedRoles: Role[] = [];
  selectedGroups: GroupListData[] = [];
  roleIds: number[] = [];
  groupIds: number[] = [];
  userId: number = null;

  userEditObj = {
    employeeNumber: [
      null,
      [
        Validators.required,
        NumberValidator.onlyNumbers,
        (control: AbstractControl) => FieldLengthValidator.maxLengthNumber(control, 20),
      ],
      [this.usersManagementService.employeeNumberValidator(this.id)],
    ],
    nameKanji: ['', [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.maxNotRequired]],
    nameFamilyKanji: ['', [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.maxNotRequired]],
    nameKatakana: ['', [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.maxNotRequired]],
    nameFamilyKatakana: [
      '',
      [Validators.required, WhiteSpaceValidator.noWhiteSpace, FieldLengthValidator.maxNotRequired],
    ],
    email: [
      '',
      [Validators.required, WhiteSpaceValidator.noWhiteSpace, emailValidator],
      [this.usersManagementService.emailValidatorService(this.id)],
    ],
    role_id: [[]],
    group_id: [[]],
  };
  userFormObj = {
    ...this.userEditObj,
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(20)]],
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private fb: UntypedFormBuilder,
    private usersManagementService: UsersManagementService,
    private notify: notifierService,
    private validationHandlerService: ValidationHandlerService,
    private dialog: MatDialog,
    private auth: AuthenticationService
  ) {}

  ngOnInit(): void {
    const fb = this.fb;

    if (this.route.snapshot.data['breadcrumb'] === 'add-new-user') {
      this.editMode = false;
      this.userForm = fb.group(this.userFormObj);
      this.getAllRoles();
            this.getAllGroups();
    } else {
      this.userForm = fb.group(this.userEditObj);
      this.editMode = true;
      this.getUserInfo(this.userId);
    }
  }
  /**
   * Getter for id from route
   * @return user id as a number
   */
  get id(): number {
    this.userId = +this.route.snapshot.paramMap.get('id');
    return this.userId;
  }

  getControl(field: string) {
    return this.userForm.get(field);
  }

  /**
   * Responsible for deleting the role when clicking on (Role Chips) and upadting the "allRoles" array elements.
   * @param {Role} role to know the clicked role to apply uncheck on it.
   */
  removeRole(role: Role) {
    const index = this.getRoles().indexOf(role);
    const checkIndex = this.allRoles.findIndex(({ id }) => id === role.id);
    this.allRoles[checkIndex]['selected'] = false;
    this.getRoles().splice(index, 1);
  }

  /**
   * Responsible for deleting the group when clicking on (Group Chips) and updating the "allGroups" array elements.
   * @param {GroupListData} group to know the clicked group to apply uncheck on it.
   */
  removeGroup(group: GroupListData) {
    const index = this.getGroups().indexOf(group);
    const checkIndex = this.allGroups.findIndex(({ id }) => id === group.id);
    this.allGroups[checkIndex]['selected'] = false;
    this.getGroups().splice(index, 1);
  }

  getRoles() {
        return this.userForm.get('role_id').value;
  }

  getGroups() {
    return this.userForm.get('group_id').value;
  }

  /**
   * Responsible for toggle the role checkbox and updating the "allRoles" array elements.
   * @param {Role} role to know the clicked role to apply toggle it.
   */
  roleFlip(ev, role: Role) {
    const checked: boolean = ev.checked;
    if (checked) {
      role['selected'] = true;
      return this.getRoles().push(role);
    }
    const index = this.getRoles().findIndex(({ id }) => id === role.id);
    return this.getRoles().splice(index, 1);
  }

  /**
   * Responsible for toggle the group checkbox and updating the "allGroups" array elements.
   * @param {GroupListData} group to know the clicked group to apply toggle it.
   */
  groupFlip(ev, group: GroupListData) {
    const checked: boolean = ev.checked;
    if (checked) {
      group['selected'] = true;
      return this.getGroups().push(group);
    }
    const index = this.getGroups().findIndex(({ id }) => id === group.id);
    return this.getGroups().splice(index, 1);
  }

  /**
   * Responsible for submit the user form with call End Point to edit existing user if the (id) exists else add new user.
   */
  submitUserForm() {
    if (this.userId) this.editUserInfo();
    else {
      this.usersManagementService.addUser(this.copyUserForm()).subscribe({
        next: res => {
          this.notify.showNotification(res.message, 'success');
          this.router.navigate(['../'], { relativeTo: this.route });
        },
        error: error => {
          this.validationHandlerService.handlingValidationErrors(error, this.userForm);
        },
      });
    }
  }

  /**
   * Help you to get User form with all roles and groups.
   * @param {string} copyType
   * @returns copyForm value
   */
  copyUserForm(copyType?: string) {
    let copyForm = copyType === 'copyEdit' ? this.fb.group(this.userEditObj) : this.fb.group(this.userFormObj);
    copyForm.patchValue(this.userForm.value);
    copyForm.patchValue({
      role_id: this.getRoles().map(role => role.id),
      group_id: this.getGroups().map(group => group.id),
    });
    return copyForm.value;
  }

  /**
   * This is responsible for call edit user End Point.
   */
  editUserInfo() {
    this.usersManagementService.editUser(this.userId, this.copyUserForm('copyEdit')).subscribe({
      next: res => {
        if (res.data.id === this.auth.user.getValue().id) {
          let data: UserClass = res.data;
          data.access_token = this.auth.user.getValue().access_token;
          data['hasChangedPassword'] = this.auth.user.getValue().hasChangedPassword;
          this.auth.user.next(data);
          if (localStorage.getItem('rememberMe')) {
            localStorage.setItem('userData', JSON.stringify(data));
          } else {
            sessionStorage.setItem('userData', JSON.stringify(data));
          }
        }
        this.router.navigate(['../'], { relativeTo: this.route });
      },
      error: error => {
        this.validationHandlerService.handlingValidationErrors(error, this.userForm);
      },
    });
  }

  /**
   * This is responsible for call End Point to get the user data.
   * @param {number} userId
   */
  getUserInfo(userId: number) {
    this.usersManagementService.getUserInfoWithSelected(userId).subscribe((user: User) => {
      this.allGroups = user.groups;
      this.allRoles = user.roles;
      this.userName = user.nameFamilyKanji + ' ' + user.nameKanji;
      this.userForm.setValue({
        employeeNumber: user.employeeNumber,
        nameKanji: user.nameKanji,
        nameFamilyKanji: user.nameFamilyKanji,
        nameKatakana: user.nameKatakana,
        nameFamilyKatakana: user.nameFamilyKatakana,
        email: user.email,
        role_id: user.roles.filter(role => role.selected === true),
        group_id: user.groups.filter(group => group.selected === true),
      });
    });
  }

  getAllRoles() {
    this.usersManagementService.getAllRoles().subscribe(res => {
      this.allRoles = res;
    });
  }

  getAllGroups() {
    this.usersManagementService.getAllGroups().subscribe(res => {
      this.allGroups = res.data;
    });
  }

  /**
   * This is responsible for displaying the dialog for changing passwords.
   * When successful it will update the password flag to hide (change your password warning).
   * Change you password warning is displayed when the user has the first login into the system.
   */
  openChangePassword() {
    this.dialog
      .open(ChangePasswordDialogComponent, {
        width: '400px',
        height: '300px',
        scrollStrategy: new NoopScrollStrategy(),
        data: this.userId,
      })
      .afterClosed()
      .subscribe(result => {
        if (result === 'changed') {
          this.auth.updatePasswordFlag();
        }
      });
  }

  cancel() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }
}
