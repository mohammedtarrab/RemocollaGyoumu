import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { CertificateSettingsService } from '../../../services/certificate-settings.service';

@Component({
  selector: 'edit-certificate-category-dialog-user',
  templateUrl: './edit-certificate-category.dialog.html',
  styleUrls: ['./edit-certificate-category.dialog.scss'],
})
export class EditCertificateCategoryDialog implements OnInit {
  editCertificateCategoryFormGroup: FormGroup;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<EditCertificateCategoryDialog>,
    private fb: FormBuilder,
    private certificateSettingsService: CertificateSettingsService
  ) {}
  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
  }
  private initFormGroup() {
    this.editCertificateCategoryFormGroup = this.fb.group({
      title: [
        null,
        [
          Validators.required,
          WhiteSpaceValidator.noWhiteSpace,
          control => FieldLengthValidator.maxNotRequired(control, 20),
        ],
      ],
    });
  }
  private updateFormGroup() {
    this.editCertificateCategoryFormGroup.patchValue({ ...this.data });
  }
  cancel() {
    this.dialogRef.close();
  }
  save() {
    this.certificateSettingsService
      .editCate(this.data.id, this.editCertificateCategoryFormGroup.value)
      .subscribe(({ categories }) => {
        this.dialogRef.close(categories);
      });
  }
}
