import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import * as moment from 'moment';
import { CertificateManagementService } from '../../../services/certificate-management.service';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';

@Component({
  selector: 'edit-employee-certificate-dialog-user',
  templateUrl: './edit-employee-certificate.dialog.html',
  styleUrls: ['./edit-employee-certificate.dialog.scss'],
})
export class EditEmployeeCertificateDialog implements OnInit {
  editEmployeeCertificateFormGroup: FormGroup;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<EditEmployeeCertificateDialog>,
    private fb: FormBuilder,
    private certificateManagementService: CertificateManagementService
  ) {}
  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
  }
  private initFormGroup() {
    this.editEmployeeCertificateFormGroup = this.fb.group({
      certificateNum: [
        null,
        [
          Validators.required,
          control => FieldLengthValidator.maxNotRequired(control, 6),
          WhiteSpaceValidator.noWhiteSpace,
        ],
      ],
      obtainDate: [null, Validators.required],
    });
  }
  private updateFormGroup() {
    this.editEmployeeCertificateFormGroup.patchValue({ ...this.data });
  }
  cancel() {
    this.dialogRef.close();
  }
  save() {
    this.certificateManagementService
      .updateEmployeeCertificate(this.data.id, this.data.employeeId, {
        ...this.editEmployeeCertificateFormGroup.value,
        obtainDate: moment(this.editEmployeeCertificateFormGroup.value.obtainDate).format('yyyy-MM-DD'),
      })
      .subscribe(res => {
        this.dialogRef.close(res);
      });
  }
}
