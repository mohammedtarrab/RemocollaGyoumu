import { Component, OnInit, Inject, ViewChild, AfterViewInit, ElementRef, ChangeDetectorRef } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { of, delay } from 'rxjs';

/**
 * Angular component for editing a node in a dialog.
 */
@Component({
  selector: 'app-edit-node-dialog',
  templateUrl: './edit-node-dialog.component.html',
  styleUrls: ['./edit-node-dialog.component.scss'],
})
export class EditNodeDialogComponent implements OnInit, AfterViewInit {
  /**
   * Form group for editing a node.
   * @type {UntypedFormGroup}
   */
  public editNodeFormGroup: UntypedFormGroup;

  /**
   * Translation key for access.
   * @type {string}
   */
  public accessTranslation = availableRoutes.companyDetailsManagement + '.' + availableRoutes.companyStructure;

  /**
   * Reference to the job title input element.
   * @type {ElementRef}
   */
  @ViewChild('jobTitle') jobTitle: ElementRef;

  constructor(
    private fb: UntypedFormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<EditNodeDialogComponent>,
    private cdRef: ChangeDetectorRef
  ) {}

  /**
   * Initializes the form group for editing a node.
   */
  ngOnInit(): void {
    this.initFormGroup();
  }

  /**
   * After the view has been initialized, focus on the job title input.
   */
  ngAfterViewInit(): void {
    this.cdRef.detectChanges();
    of('')
      .pipe(delay(0))
      .subscribe(() => {
        this.jobTitle.nativeElement.focus();
      });
  }

  /**
   * Initializes the form group for editing a node and sets the initial values based on the injected data.
   */
  private initFormGroup(): void {
    this.editNodeFormGroup = this.fb.group({
      job_title: [null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]],
      department_id: [null, [Validators.required]],
    });
    this.editNodeFormGroup.patchValue({
      job_title: this.data.node.label,
      department_id: this.data.node.department.id,
    });
  }

  /**
   * Handles the node edit action, collects the edited node data, and closes the dialog.
   */
  public editNode(): void {
    this.dialogRef.close({
      name: this.editNodeFormGroup.get('job_title').value,
      department_id: this.editNodeFormGroup.get('department_id').value,
    });
  }

  /**
   * Closes the dialog without saving changes.
   */
  closeDialog(): void {
    this.dialogRef.close();
  }
}
