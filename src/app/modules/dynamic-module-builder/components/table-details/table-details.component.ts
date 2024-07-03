import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { ChoicesComponent } from '../../dialogs/choices/choices.component';
import { ValidationsComponent } from '../../dialogs/validations/validations.component';
import { DynamicColumnType, DynamicTable } from '../../interfaces/dynamic-table.interface';
import { DynamicModuleBuilderService } from '../../services/dynamic-module-builder.service';

@Component({
  selector: 'm39-table-details',
  templateUrl: './table-details.component.html',
  styleUrls: ['./table-details.component.scss'],
})
export class TableDetailsComponent implements OnInit {
  accessTranslation =
    availableRoutes.dynamicManagement +
    '.' +
    availableRoutes.dynamicTablesList +
    '.' +
    availableRoutes.dynamicTableDetails;
  details: DynamicTable;
  columnsForm: FormGroup;
  types: DynamicColumnType[] = [
    { id: 1, name: 'String' },
    { id: 2, name: 'Boolean' },
    { id: 3, name: 'Number' },
    { id: 4, name: 'Choice' },
  ];
  validations = {
    1: 'Max',
    2: 'Min',
    3: 'Size',
    4: 'Unique',
    5: 'Required',
  };
  constructor(
    private dynamicService: DynamicModuleBuilderService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private dialog: DialogService
  ) {
    this.columnsForm = fb.group({
      columns: fb.array([]),
    });
  }

  ngOnInit(): void {
    let id = +this.route.snapshot.paramMap.get('id');
    this.dynamicService.getTableDetails(id).subscribe(res => {
      this.details = res.data;
    });
  }

  columnGroup() {
    return this.fb.group({
      id: [''],
      name: ['', [Validators.required]],
      label: ['', [Validators.required]],
      type: ['', [Validators.required]],
      validations: this.fb.array([]),
      choices: this.fb.array([]),
      default_value: [''],
      display: [false],
      required: [true],
      unique: [true],
    });
  }
  getColumns() {
    return <FormArray>this.columnsForm.get('columns');
  }
  addColumn() {
    this.getColumns().push(this.columnGroup());
  }

  getValidations(col) {
    return (col.controls['validations'] as FormArray).controls;
  }
  getValid(valid) {
    let type = (valid as FormGroup).get('type')?.value;
    if (type) return this.validations[type];
    return '';
  }
  openValidationDialog(columnControl) {
    this.dialog
      .openDialog(ValidationsComponent, {
        size: 'm',
        data: {
          validations: columnControl?.get('validations'),
          available_validations: [
            { label: 'Max', type: 1 },
            { label: 'Min', type: 2 },
            { label: 'Size', type: 3 },
          ],
          required: columnControl.get('required'),
          unique: columnControl.get('unique'),
        },
      })
      .subscribe(data => {
        if (data) {
        }
      });
  }
  getProp(name: string, col) {
    return col.get(name)?.value;
  }
  checkType(columnControl) {
    if (columnControl.get('type')?.value === 4) {
      this.dialog
        .openDialog(ChoicesComponent, {
          size: 'm',
          data: {
            choices: columnControl?.get('choices'),
          },
        })
        .subscribe(data => {
          if (data) {
          }
        });
    }
  }
  editTable() {}
}
