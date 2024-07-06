import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { CertificateManagementService } from '../../../services/certificate-management.service';
import * as moment from 'moment';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';

@Component({
  selector: 'renew-certificate-dialog-user',
  templateUrl: './renew-certificate.dialog.html',
  styleUrls: ['./renew-certificate.dialog.scss'],
})
export class RenewCertificateDialog implements OnInit {
  renewCertificateFormGroup: FormGroup;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<RenewCertificateDialog>,
    private fb: FormBuilder,
    private certificateManagementService: CertificateManagementService,
    private notify: notifierService
  ) {}
  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
  }
  private initFormGroup() {
    this.renewCertificateFormGroup = this.fb.group({
      certificateNum: [
        null,
        [
          WhiteSpaceValidator.noWhiteSpace,
          Validators.required,
          control => FieldLengthValidator.maxNotRequired(control, 6),
        ],
      ],
      obtainDate: [null, [Validators.required]],
    });
  }
  private updateFormGroup() {
    this.renewCertificateFormGroup.patchValue({ ...this.data });
  }
  cancel() {
    this.dialogRef.close();
  }
  save() {
    this.certificateManagementService
      .renewCertificate(
        this.data.id,
        {
          ...this.renewCertificateFormGroup.value,
          obtainDate: moment(this.renewCertificateFormGroup.value.obtainDate).format('yyyy-MM-DD'),
          employeeId: this.data.employeeId,
        },
        this.data?.paginationConfig
      )
      .subscribe({
        next: res => {
          this.dialogRef.close(res);
        },
      });
  }
}
