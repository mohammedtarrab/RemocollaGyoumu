import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { Subscription, switchMap } from 'rxjs';
import { CertificateManagementService } from '../../../services/certificate-management.service';
import { CertificateSubCategory } from '../../../interfaces/certificate-subcategory.interface';

@Component({
  selector: 'add-certificate-dialog-user',
  templateUrl: './add-certificate.dialog.html',
  styleUrls: ['./add-certificate.dialog.scss'],
})
export class AddCertificateDialog implements OnInit {
  addCertificateFormGroup: UntypedFormGroup;
  categorySubscription: Subscription;
  subCategories: CertificateSubCategory[] = [];
  isLoading = false;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<AddCertificateDialog>,
    private fb: FormBuilder,
    private certificateManagementService: CertificateManagementService
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    this.categorySubscription = this.addCertificateFormGroup
      .get('category')
      .valueChanges.pipe(
        switchMap(id => {
          this.isLoading = true;
          return this.certificateManagementService.filterSubCategory(id);
        })
      )
      .subscribe(({ subCategories }: { subCategories: CertificateSubCategory[] }) => {
        this.addCertificateFormGroup.get('subCategory').reset();
        this.isLoading = false;
        this.subCategories = subCategories;
      });
  }

  cancel() {
    this.dialogRef.close();
  }
  private initFormGroup() {
    this.addCertificateFormGroup = this.fb.group({
      title: [
        null,
        [
          WhiteSpaceValidator.noWhiteSpace,
          control => FieldLengthValidator.maxNotRequired(control, 20),
          Validators.required,
        ],
      ],
      validity: [{ value: null, disabled: true }, [NumberValidator.onlyNumbers, Validators.max(99), Validators.min(1)]],
      hasValidity: [false],
      category: [null, Validators.required],
      subCategory: [null],
      notes: [null, [control => FieldLengthValidator.maxNotRequired(control, 50)]],
    });
  }
  save() {
    let data;
    if (this.addCertificateFormGroup.value.validity) {
      data = {
        ...this.addCertificateFormGroup.value,
        validity: +this.addCertificateFormGroup.value.validity,
      };
    } else {
      data = {
        ...this.addCertificateFormGroup.value,
      };
    }
    this.certificateManagementService.addCertificate(data).subscribe(res => {
      this.dialogRef.close(res);
    });
  }
  updateValidity(checkbox: boolean) {
    const validity = this.addCertificateFormGroup.get('validity');
    if (checkbox) {
      validity.enable();
      validity.addValidators([Validators.required]);
    } else {
      validity.disable();
      validity.removeValidators([Validators.required]);
    }
    validity.updateValueAndValidity();
  }
  onHasValidityChange(event: MatCheckboxChange) {
    this.updateValidity(event.checked);
  }
}
