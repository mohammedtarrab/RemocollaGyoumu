import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { CertificateSettingsService } from '../../../services/certificate-settings.service';

@Component({
  selector: 'add-certificate-sub-category-dialog-user',
  templateUrl: './add-certificate-sub-category.dialog.html',
  styleUrls: ['./add-certificate-sub-category.dialog.scss'],
})
export class AddCertificateSubCategoryDialog implements OnInit {
  addCertificateSubCategoryFormGroup: FormGroup;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<AddCertificateSubCategoryDialog>,
    private fb: FormBuilder,
    private certificateSettingsService: CertificateSettingsService
  ) {}
  ngOnInit(): void {
    this.initFormGroup();
    this.updateFormGroup();
  }
  private initFormGroup() {
    this.addCertificateSubCategoryFormGroup = this.fb.group({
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
    this.addCertificateSubCategoryFormGroup.patchValue({ ...this.data });
  }
  cancel() {
    this.dialogRef.close();
  }
  save() {
    this.certificateSettingsService
      .addCate({ ...this.addCertificateSubCategoryFormGroup.value, parentId: this.data.parentId })
      .subscribe(({ categories }) => {
        this.dialogRef.close(categories);
      });
  }
}
