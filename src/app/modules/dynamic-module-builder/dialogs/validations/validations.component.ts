// import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'm39-validations-dialog',
  templateUrl: './validations.component.html',
  styleUrls: ['./validations.component.scss'],
})
export class ValidationsComponent implements OnInit {
  public accessTranslation =
    availableRoutes.dynamicManagement +
    '.' +
    availableRoutes.dynamicTablesList +
    '.' +
    availableRoutes.dynamicTableDetails;
  public validationsForm: FormGroup;
  public selectedColor = '#f5b1bc';

  constructor(
    private fb: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<ValidationsComponent>,
    private cdRef: ChangeDetectorRef
  ) {
    this.initFormGroup();
  }

  ngOnInit(): void {}
  initFormGroup(): void {
    this.validationsForm = this.fb.group({
      required: [this.data.required?.value],
      unique: [this.data.unique?.value],
      validations: this.fb.array([]),
    });
    this.data.validations.controls.forEach(cont => {
      this.getValidations().push(cont);
    });
  }
  validationGroup() {
    return this.fb.group({
      type: [1],
      label: [''],
    });
  }
  getValidations() {
    return this.validationsForm.get('validations') as FormArray;
  }

  addValidation() {
    this.getValidations().push(this.validationGroup());
  }

  save(): void {
    this.data.validations.clear();
    this.getValidations().controls.forEach(cont => {
      this.data.validations.push(cont);
    });
    const required = this.validationsForm.get('required').value;
    const unique = this.validationsForm.get('unique').value;
    this.data.required?.setValue(required);
    this.data.unique?.setValue(unique);
    this.dialogRef.close(true);
  }

  close() {
    this.dialogRef.close();
  }
}
