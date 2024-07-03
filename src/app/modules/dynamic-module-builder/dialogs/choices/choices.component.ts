import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { ChangeDetectorRef, Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'm39-choices-dialog',
  templateUrl: './choices.component.html',
  styleUrls: ['./choices.component.scss'],
})
export class ChoicesComponent implements OnInit {
  public accessTranslation =
    availableRoutes.dynamicManagement +
    '.' +
    availableRoutes.dynamicTablesList +
    '.' +
    availableRoutes.dynamicTableDetails;
  public choicesForm: FormGroup;
  public selectedColor = '#f5b1bc';

  constructor(
    private fb: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<ChoicesComponent>,
    private cdRef: ChangeDetectorRef
  ) {
    this.initFormGroup();
  }

  ngOnInit(): void {}
  initFormGroup(): void {
    this.choicesForm = this.fb.group({
      choices: this.fb.array([]),
    });
    this.data.choices.controls.forEach(cont => {
      this.getChoices().push(cont);
    });
  }
  choiceGroup() {
    return this.fb.group({
      value: ['', [Validators.required]],
      label: ['', [Validators.required]],
    });
  }
  getChoices() {
    return this.choicesForm.get('choices') as FormArray;
  }

  addChoice() {
    this.getChoices().push(this.choiceGroup());
  }

  save(): void {
    this.data.choices.clear();
    this.getChoices().controls.forEach(cont => {
      this.data.choices.push(cont);
    });

    this.dialogRef.close(true);
  }
  drop(event: CdkDragDrop<string[]>) {
    moveItemInArray(this.getChoices().controls, event.previousIndex, event.currentIndex);
  }
  close() {
    this.dialogRef.close();
  }
}
