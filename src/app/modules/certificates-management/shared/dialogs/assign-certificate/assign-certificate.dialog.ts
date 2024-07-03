import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CertificateManagementService } from '../../../services/certificate-management.service';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { OverTimePage } from 'src/app/modules/employee-work-management/overtime-settings/overtime-settings.listener.component';
import { RequiredIfValidator } from '../../validators/certificate-required-if.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';

@Component({
  selector: 'assign-certificate-dialog-user',
  templateUrl: './assign-certificate.dialog.html',
  styleUrls: ['./assign-certificate.dialog.scss'],
})
export class AssignCertificateDialog implements OnInit {
  assignCertificateFormGroup: FormGroup;
  employees = [];
  arrayLength: number;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<AssignCertificateDialog>,
    private fb: FormBuilder,
    private certificateManagementService: CertificateManagementService,
    private overtimeService: OverTimePage
  ) {}
  ngOnInit(): void {
    this.initFormGroup();
    this.certificateManagementService.getCertificatesEmployees(this.data.id).subscribe(({ employees }) => {
      this.arrayLength = employees.length;
      this.updateFormArray(employees);
    });
  }
  private initFormGroup() {
    this.assignCertificateFormGroup = this.fb.group({
      certificateId: [this.data.id, Validators.required],
      employees: this.fb.array([]),
    });
  }
  cancel() {
    this.dialogRef.close();
  }
  save() {
    this.certificateManagementService
      .assignCertificate(this.data.id, {
        certificateId: this.assignCertificateFormGroup.value.id,
        employees: this.employees,
      })
      .subscribe(res => {
        this.dialogRef.close(res);
      });
  }
  onSelectedCertificates(employees) {
    this.employees = employees;
  }
  get formArray() {
    return this.assignCertificateFormGroup.get('employees') as FormArray;
  }
  get formArrayControls() {
    return (this.assignCertificateFormGroup.get('employees') as FormArray).controls;
  }
  updateFormArray = data => {
    this.formArray.clear();
    data.forEach(el => {
      const formGroup = this.buildFormGroup();
      formGroup.patchValue(el);
      (this.assignCertificateFormGroup.get('employees') as FormArray).push(formGroup);
    });
  };
  buildFormGroup(): FormGroup {
    return this.fb.group(
      {
        id: [null],
        employeeName: [null],
        image: [null],
        isSelected: [false],
        certificateNum: [
          null,
          [WhiteSpaceValidator.noWhiteSpace, control => FieldLengthValidator.maxNotRequired(control, 50)],
        ],
        obtainDate: [null, []],
      },
      {
        validator: RequiredIfValidator('isSelected', ['certificateNum', 'obtainDate']),
      }
    );
  }
}
