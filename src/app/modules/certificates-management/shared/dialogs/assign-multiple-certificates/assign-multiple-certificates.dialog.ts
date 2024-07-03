import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { CertificateManagementService } from '../../../services/certificate-management.service';
import { RequiredIfValidator } from '../../validators/certificate-required-if.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';

@Component({
  selector: 'assign-multiple-certificates-dialog-user',
  templateUrl: './assign-multiple-certificates.dialog.html',
  styleUrls: ['./assign-multiple-certificates.dialog.scss'],
})
export class AssignMultipleCertificatesDialog implements OnInit {
  assignMultipleCertificatesFormGroup: FormGroup;
  employees = [];
  isLoading: boolean;
  arrayLength: number;
  certificates = [];
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<AssignMultipleCertificatesDialog>,
    private fb: FormBuilder,
    private certificateManagementService: CertificateManagementService
  ) {}
  ngOnInit(): void {
    this.initFormGroup();
    // this.updateFormGroup();
    this.assignMultipleCertificatesFormGroup.get('employeeId').valueChanges.subscribe(id => {
        this.certificateManagementService.getEmployeeCertificates(id).subscribe(({ certificates }) => {
          this.arrayLength = certificates.length;
          this.updateFormArray(certificates);
        });
      // if (typeof +id == 'number')
    });
  }
  private initFormGroup() {
    this.assignMultipleCertificatesFormGroup = this.fb.group({
      employeeId: [null, [Validators.required]],
      certificates: this.fb.array([]),
    });
  }
  private updateFormGroup() {
    // this.certificateManagementService.getAllEmployees(true).subscribe(({ employees }) => {
    //   this.employees = employees;
    // });
  }
  cancel() {
    this.dialogRef.close();
  }
  save() {
    if (this.assignMultipleCertificatesFormGroup.valid)
      this.certificateManagementService
        .assignMultipleCertificates({
          employeeId: this.assignMultipleCertificatesFormGroup.value.employeeId,
          certificates: this.certificates,
        })
        .subscribe(res => this.dialogRef.close(res));
    // this.dialogRef.close('hello');
  }
  get formArrayControls() {
    return (this.assignMultipleCertificatesFormGroup.get('certificates') as FormArray).controls;
  }
  buildFormGroup(): FormGroup {
    return this.fb.group(
      {
        id: [null],
        title: [null],
        isSelected: [false],
        certificateNum: [
          null,
          [WhiteSpaceValidator.noWhiteSpace, control => FieldLengthValidator.maxNotRequired(control, 6)],
        ],
        obtainDate: [null, []],
      },
      {
        validator: RequiredIfValidator('isSelected', ['certificateNum', 'obtainDate']),
      }
    );
  }
  updateFormArray = data => {
    this.formArray.clear();
    data.forEach(el => {
      const formGroup = this.buildFormGroup();
      formGroup.patchValue(el);
      (this.assignMultipleCertificatesFormGroup.get('certificates') as FormArray).push(formGroup);
    });
  };
  get formArray() {
    return this.assignMultipleCertificatesFormGroup.get('certificates') as FormArray;
  }
  onSelectedCertificates(certificates) {
    this.certificates = certificates;
  }
}
