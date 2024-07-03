import { AfterViewInit, Component, ElementRef, Inject, OnInit, ViewChild, ChangeDetectorRef } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators, UntypedFormControl } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { of, delay } from 'rxjs';
/**
 * Angular component for editing a company department in a dialog.
 */
@Component({
  selector: 'app-edit-company-department',
  templateUrl: './edit-company-department.component.html',
  styleUrls: ['./edit-company-department.component.scss'],
})
export class EditCompanyDepartmentComponent implements OnInit, AfterViewInit {
  @ViewChild('departmentName') departmentName: ElementRef;
  public accessTranslation = availableRoutes.companyDetailsManagement + '.' + availableRoutes.companyDepartment;
  public editDepartmentFormGroup: UntypedFormGroup;
  public selectedColor;
  public ColorControl = new UntypedFormControl({});

  constructor(
    private fb: UntypedFormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: { name: string; color: string },
    private dialogRef: MatDialogRef<EditCompanyDepartmentComponent>,
    private cdRef: ChangeDetectorRef
  ) {
    this.initFormGroup();
    this.updateFormGroup();
  }

  ngOnInit(): void {}

  /**
   * After the view has been initialized, focus on the department name input, set the selected color,
   * and set the value of the color control.
   */
  ngAfterViewInit(): void {
    this.cdRef.detectChanges();
    of('')
      .pipe(delay(0))
      .subscribe(() => {
        this.departmentName.nativeElement.focus();
        this.selectedColor = this.data.color;
        this.ColorControl.setValue(this.selectedColor);
      });
  }

  /**
   * Handles the color change event and updates the selected color.
   * @param {any} e The selected color.
   */
  onChangeColor(e: any): void {
    this.selectedColor = e;
  }

  /**
   * Initializes the form group for editing a company department.
   */
  initFormGroup(): void {
    this.editDepartmentFormGroup = this.fb.group({
      name: [null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]],
    });
  }

  /**
   * Updates the form group with the data received from the dialog.
   */
  private updateFormGroup(): void {
    this.editDepartmentFormGroup.patchValue(this.data);
  }

  /**
   * Send changes made to the company department when closes the dialog.
   */
  public save(): void {
    this.dialogRef.close({ name: this.editDepartmentFormGroup.get('name').value, color: this.ColorControl.value });
  }

  /**
   * Closes the dialog without saving changes.
   */
  closeDialog(): void {
    this.dialogRef.close();
  }
}
