import { Component } from '@angular/core';
import { FormGroup, Validators } from '@angular/forms';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { CertificateDetailsGridComponent } from './ag-grid/certificate-details.grid';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { Subscription } from 'rxjs';
import { CertificateData } from 'src/app/modules/certificates-management/interfaces/certificate-data.interface';
import { AssignCertificateDialog } from 'src/app/modules/certificates-management/shared/dialogs/assign-certificate/assign-certificate.dialog';

@Component({
  selector: 'app-certificate-details',
  templateUrl: './certificate-details.component.html',
  styleUrls: ['./certificate-details.component.scss'],
})
/*
 * this component is responsible for showing certificate details and edit certificate details
 */
export class CertificateDetailsComponent extends CertificateDetailsGridComponent {
  editMode: boolean = false;
  certificateDetailsFormGroup: FormGroup;
  data!: CertificateData;
  categoryIdSubscription: Subscription;
  isLoading: boolean = false;
  override ngOnInit() {
    super.ngOnInit();
    this.initFormGroup();
    this.initAgGrid();
    this.categoryIdSubscription = this.certificateDetailsFormGroup.get('categoryId').valueChanges.subscribe(id => {
      this.isLoading = true;
      this.certificateManagementService.filterSubCategory(id).subscribe(({ subCategories }) => {
        this.data.subCategories = subCategories;
        this.isLoading = false;
        this.certificateDetailsFormGroup.get('subCategoryId').reset();
      });
    });
  }
  initAgGrid() {
    this.certificateManagementService
      .getCertificateDetails(this.id, this.paginationConfig)
      .subscribe((res: CertificateData) => {
        this.updateData(res);
      });
  }

  /**
   * this method is responsible for initializing the form group
   */
  private initFormGroup() {
    this.certificateDetailsFormGroup = this.fb.group({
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
      notes: [null, [control => FieldLengthValidator.maxNotRequired(control, 50)]],
      categoryId: [null, Validators.required],
      subCategoryId: [null],
    });
  }

  /**
   * this method is responsible for update validity either enable it or disable it if the checkbox value is true or false respectively
   * @param {boolean} checkbox - the checkbox value
   */
  updateValidity(checkbox: boolean) {
    const validity = this.certificateDetailsFormGroup.get('validity');
    if (checkbox) {
      validity.enable();
      validity.addValidators([Validators.required]);
    } else {
      validity.disable();
      validity.removeValidators([Validators.required]);
    }
    validity.updateValueAndValidity();
  }
  /**
   * this method is called when the checkbox changes and it is responsible for calling the update validity method
   * @param {MatCheckboxChange} event -
   */
  onHasValidityChange(event: MatCheckboxChange) {
    this.updateValidity(event.checked);
  }
  getFormValues(name) {
    return this.certificateDetailsFormGroup?.get(name).value;
  }

  /**
   * this method is responsible for getting the selected value in either the categories or the subcategories
   * @param {string} propName - is the property name that exist in the data array to filter on it
   * @param {string} name - is the name of the form control to get the value from it
   */
  getSelectorValue(propName, name) {
    if (this.data && this.data[propName]?.filter(el => el.id == this.getFormValues(name))[0]) {
      return this.data[propName]?.filter(el => el.id == this.getFormValues(name))[0].title;
    }
  }

  /**
   * this method is responsible for opening the dialog to assign new employee to the current certificate
   */
  assignEmployee() {
    this.dialogService
      .openDialog(AssignCertificateDialog, {
        width: '750px',
        height: '550px',
        data: {
          accessTranslation: this.accessTranslation,
          id: this.id,
        },
      })
      .subscribe(data => {
        if (data) {
          this.setRowData(data.employees);
        }
      });
  }
  updatePage(page) {
    this.catchPagination(page);
    this.initAgGrid();
  }
  back() {
    this.router.navigateByUrl('layout/certificates-management/certificates-list');
  }
  openEditMode() {
    this.editMode = true;
  }

  cancelEditMode() {
    this.editMode = false;
    // reset the validity
    if (this.data.certificate['hasValidity']) this.certificateDetailsFormGroup.get('validity').enable();
    else this.certificateDetailsFormGroup.get('validity').disable();
    this.certificateDetailsFormGroup?.patchValue(this.data.certificate, { emitEvent: false });
  }
  /**
   * this method is responsible for updating the certificate data
   */
  save() {
    let data;
    if (this.certificateDetailsFormGroup.value.validity) {
      data = {
        ...this.certificateDetailsFormGroup.value,
        // cast the validity before sending it to the backend because the validations from the backend
        validity: +this.certificateDetailsFormGroup.value.validity,
      };
    } else {
      data = {
        ...this.certificateDetailsFormGroup.value,
      };
    }
    this.certificateManagementService.updateCertificate(this.id, data).subscribe(res => {
      this.editMode = false;
      this.data = res;
      this.certificateDetailsFormGroup.patchValue(res.certificate, { emitEvent: false });
    });
  }

  /**
   * this method is responsible for deleting the current certificate by the delete confirmation dialog
   */
  delete() {
    this.dialogService
      .openDialog(DeleteDialogComponent, {
        width: '500px',
        height: '250px',
        panelClass: 'delete-dialog-custom',
        data: { title: 'certificate', msg: 'delete-msg', nameToDelete: this.data.certificate.title },
      })
      .subscribe(data => {
        if (data) {
          this.certificateManagementService.deleteCertificate(this.id).subscribe(res => {
            this.back();
          });
        }
      });
  }
  override ngOnDestroy(): void {
    super.ngOnDestroy();
    this.categoryIdSubscription.unsubscribe();
  }

  /**
   * this method is responsible for updating the data after getting it from the backend
   * @param res - the backend data
   */
  updateData(res) {
    this.data = res;
    this.paginationConfig = { ...this.paginationConfig, last_page: res['meta'].last_page };
    this.setRowData(res['employees']);
    this.certificateDetailsFormGroup.patchValue(this.data.certificate, { emitEvent: false });
    if (this.data.certificate['hasValidity']) {
      this.certificateDetailsFormGroup.get('validity').enable();
      this.certificateDetailsFormGroup.get('validity').addValidators([Validators.required]);
    }
  }
}
