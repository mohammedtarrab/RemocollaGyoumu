import { Component, OnInit, Inject, ChangeDetectorRef, ElementRef, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';
import { of, delay } from 'rxjs';

/**
 * Angular component for adding a node represent the department in structure page via a dialog.
 */
@Component({
  selector: 'app-add-node',
  templateUrl: './add-node-dialog.component.html',
  styleUrls: ['./add-node-dialog.component.scss'],
})
export class AddNodeDialogComponent implements OnInit {
  /**
   * Form group for adding a node.
   * @type {UntypedFormGroup}
   */
  public addNodeFormGroup: UntypedFormGroup;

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
    private dialogRef: MatDialogRef<AddNodeDialogComponent>,
    private cdRef: ChangeDetectorRef
  ) {}

  /**
   * Initializes the form group for adding a node.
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
   * Initializes the form group for adding a node.
   */
  private initFormGroup(): void {
    this.addNodeFormGroup = this.fb.group({
      job_title: [null, [Validators.required, WhiteSpaceValidator.noWhiteSpace]],
      department_id: [null, [Validators.required]],
    });
  }

  /**
   * Send the  job_title + department_id when closes the dialog.
   */
  public addNode(): void {
    this.dialogRef.close({
      name: this.addNodeFormGroup.get('job_title').value,
      department_id: this.addNodeFormGroup.get('department_id').value,
    });
  }

  /**
   * Closes the dialog without adding a node.
   */
  closeDialog() {
    this.dialogRef.close();
  }
}
