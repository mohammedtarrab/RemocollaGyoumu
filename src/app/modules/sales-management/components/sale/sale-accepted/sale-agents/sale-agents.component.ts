import { Component, Input, OnInit } from '@angular/core';
import { FormArray } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { SalesManagementService } from 'src/app/modules/sales-management/services/sales-management.service';
import { SaleAgentsOperationsDialog } from 'src/app/modules/sales-management/shared/dialogs/sale-agents-operations/sale-agents-operations.dialog';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { SaleComponent } from '../../sale.component';
/**
 * Component for managing sale agents in a sale.
 */
@Component({
  selector: 'm34-sale-agents',
  templateUrl: './sale-agents.component.html',
  styleUrls: ['./sale-agents.component.scss'],
})
export class SaleAgentsComponent implements OnInit {
  @Input('id') saleId: number;
  @Input('agentsFormArray') formArray: any;
  @Input('mode') mode: 'edit' | 'select' | 'add' = 'add';
  @Input('accessTranslation') accessTranslation: string;

  get getFormArray() {
    return this.formArray as FormArray;
  }

  get getFormArrayControllers() {
    return (this.formArray as FormArray).controls;
  }

  constructor(
    private dialogService: DialogService,
    public translate: TranslateService,
    public sale: SaleComponent,
    private salesManagementService: SalesManagementService
  ) {}

  ngOnInit(): void {}

  /**
   * Event handler for adding sale agents, After opens a dialog to add new sale agents.
   */
  onAddContractDetails() {
    this.dialogService
      .openDialog(SaleAgentsOperationsDialog, {
        width: '600px',
        height: '550px',
        data: {
          accessTranslation: this.accessTranslation,
          editMode: false,
        },
      })
      .subscribe(data => {
        if (data) {
          if (this.saleId && this.mode == 'edit') {
            this.salesManagementService.addAgent(this.saleId, data).subscribe(({ agents }) => {
              this.updateArray(agents);
            });
          } else {
            const newAgent = this.salesManagementService.buildAgentFormGroup();
            newAgent.patchValue(data);
            this.getFormArray.push(newAgent);
          }
        }
      });
  }

  /**
   * Event handler for editing sale agents, After opens a dialog to edit existing sale agents.
   * @param {FormGroup} formGroup - The form group representing the sale agent.
   */
  onEditContractDetails(formGroup) {
    this.dialogService
      .openDialog(SaleAgentsOperationsDialog, {
        width: '600px',
        height: '550px',
        data: {
          accessTranslation: this.accessTranslation,
          editMode: true,
          ...formGroup.value,
        },
      })
      .subscribe(data => {
        if (data) {
          if (this.mode == 'edit') {
            this.salesManagementService.editAgent(data.id, data).subscribe(({ agents }) => {
              this.updateArray(agents);
            });
          } else {
            formGroup.patchValue(data);
          }
        }
      });
  }

  /**
   * Event handler for deleting sale agents, After opens a confirmation dialog and deletes sale agents.
   * @param {FormGroup} formGroup - The form group representing the sale agent.
   * @param {number} index - The index of the sale agent in the form array.
   */
  onDeleteContractDetails(formGroup, index) {
    if (this.mode == 'edit') {
      this.dialogService
        .openDialog(DeleteDialogComponent, {
          width: '25rem',
          height: '15.625rem',
          data: {
            title: 'agent',
            msg: 'agent-msg',
          },
        })
        .subscribe(data => {
          if (data) {
            this.salesManagementService.deleteAgent(formGroup.get('id').value).subscribe(({ agents }) => {
              this.updateArray(agents);
            });
          }
        });
    } else {
      this.getFormArray.removeAt(index);
    }
  }

  /**
   * Updates the form array with new sale agents.
   * @param {any} data - The new sale agents data.
   */
  updateArray(data) {
    this.getFormArray.clear();
    data.forEach(formGroupValue => {
      const newFormGroup = this.salesManagementService.buildAgentFormGroup();
      newFormGroup.patchValue(formGroupValue);
      this.getFormArray.push(newFormGroup);
    });
  }
}
