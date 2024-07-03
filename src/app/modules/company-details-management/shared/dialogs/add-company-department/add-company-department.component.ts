import { ChangeDetectorRef, Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { of, delay } from 'rxjs';
/**
 * Angular component for adding a company department in a dialog.
 */
@Component({
  selector: 'app-add-company-department',
  templateUrl: './add-company-department.component.html',
  styleUrls: ['./add-company-department.component.scss'],
})
export class AddCompanyDepartmentComponent implements OnInit {
  /**
   * Reference to the department name input element.
   * @type {ElementRef}
   */
  @ViewChild('departmentName') departmentName: ElementRef;
  public accessTranslation = availableRoutes.companyDetailsManagement + '.' + availableRoutes.companyDepartment;
  public addDepartmentFormGroup: UntypedFormGroup;
  /**
   * Selected color for the company department.
   * @type {string}
   */
  public selectedColor = '#f5b1bc';

  public ColorControl = new UntypedFormControl({});

  constructor(
    private fb: UntypedFormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<AddCompanyDepartmentComponent>,
    private cdRef: ChangeDetectorRef
  ) {
    this.initFormGroup();
  }

  /**
   * After the view has been initialized, focus on the department name input and set the color value.
   */
  ngAfterViewInit(): void {
    this.cdRef.detectChanges();
    of('')
      .pipe(delay(0))
      .subscribe(() => {
        this.departmentName.nativeElement.focus();
        this.ColorControl.setValue(this.selectedColor);
      });
  }

  ngOnInit(): void {}

  /**
   * Initializes the form group for adding a company department.
   */
  initFormGroup(): void {
    this.addDepartmentFormGroup = this.fb.group({
      name: [null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]],
    });
  }

  /**
   * Handles the change event for the color input.
   * @param {*} e Event object containing the selected color.
   */
  onChangeColor(e) {
    this.selectedColor = e;
  }

  /**
   * closes the dialog with sending the addDepartmentFormGroup controls values.
   */
  save(): void {
    this.dialogRef.close({ name: this.addDepartmentFormGroup.get('name').value, color: this.ColorControl.value });
  }

  /**
   * Closes the dialog without saving.
   */
  close(): void {
    this.dialogRef.close();
  }
}
