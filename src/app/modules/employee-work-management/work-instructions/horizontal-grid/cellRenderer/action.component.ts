import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { Component } from '@angular/core';
import { CellService } from '../services/cell.service';
import { UntypedFormGroup } from '@angular/forms';
import { WorkInstructionsService } from '../../work-instructions.service';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
/**
 * Angular component representing a cell renderer for action buttons in ag-Grid.
 */
@Component({
  selector: 'm4-work-action-edit',
  template: `
    <div *ngIf="getCurrentId() >= -1 && cell?.data?.canAddWork" class="action-editing">
      <button
        mat-stroked-button
        (click)="edit()"
        color="yellow"
        *ngIf="getCurrentId() === -1"
        class="edit-row-icon-cell">
        <mat-icon svgIcon="edit_list"></mat-icon>
      </button>

      <div *ngIf="getCurrentId() === cell.data.id" class="action-editing">
        <button mat-stroked-button (click)="save()" color="save" [disabled]="getFormGroup().invalid">
          <mat-icon svgIcon="save"></mat-icon>
        </button>
        <button mat-stroked-button (click)="close()" color="gray">
          <mat-icon svgIcon="close"></mat-icon>
        </button>
      </div>
    </div>
  `,
  styles: [
    `
      .action-editing {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        img {
          border-radius: 6px;
          width: 30px;
          height: 30px;
          margin: 0.5rem 0px;
          padding: 5px;
          display: flex;
          cursor: pointer;
          justify-content: center;
          &.show-save {
            border: 1px solid var(--statusGreen);
          }
          &.show-cancel {
            border: 1px solid var(--primaryColor);
          }
          &.show-edit {
            border: solid 1px #ceb35e;
          }
        }
      }
      .edit-row-icon-cell {
        opacity: 0;
        cursor: pointer;
      }
    `,
  ],
})
export class ActionCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;
  days: UntypedFormGroup;
  constructor(
    private cellService: CellService,
    private workInsService: WorkInstructionsService,
    private notifierService: notifierService
  ) {}

  /**
   * Initializes the cell renderer with the provided parameters.
   * @param {ICellRendererParams} params - The cell renderer parameters.
   */
  agInit(params: ICellRendererParams): void {
    this.cell = params;
  }

  /**
   * Refreshes the cell renderer with the provided parameters.
   * @param {ICellRendererParams} params - The cell renderer parameters.
   * @returns {boolean} - Returns true.
   */
  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }

  /**
   * Returns the current ID from the cell service.
   * @returns {number} - The current ID.
   */
  getCurrentId() {
    return this.cellService.currentRow.getValue();
  }

  /**
   * Handles the click event when the edit button is clicked.
   * Checks if there is a day type, then sets the edit mode, deselects all rows, and updates the data.
   */
  edit() {
    if (this.workInsService.noDayType()) return;
    let newObj = { ...this.cell.data, editMode: true };
    this.cell.api.deselectAll();
    this.cell.node.setSelected(true);
    this.cell.node.setData(newObj);
    this.cellService.setCurrentRow(this.cell.data.id);
  }
  /**
   * refactoring function save()
   */
  // save() {
  //   this.workInsService.updateSingleRow(this.cell.data.id, this.getFormGroup().value)
  //     .subscribe({
  //       next: res => this.handleSaveResponse(res)
  //     });
  // }

  // handleSaveResponse(res) {
  //   const { successAddedWorkinstructions, data } = res;
  //   const updatedDays = this.updateDays(this.getFormGroup().value, successAddedWorkinstructions);

  //   this.workInsService.workInstructionUpdater$.next({
  //     starts_at: data?.day_report?.workInstruction?.starts_at,
  //     ends_at: data?.day_report?.workInstruction?.ends_at,
  //   });

  //   const newObj = {
  //     ...this.cell.data,
  //     ...updatedDays,
  //     editMode: false,
  //     fieldBefore: updatedDays.filter(day => day.id !== null).length < 7,
  //     workInsBug: false,
  //   };

  //   this.getFormGroup().patchValue(newObj);
  //   this.cell.node.setData(newObj);
  //   this.cell.api.redrawRows({ rowNodes: [this.cell.node] });
  //   this.cellService.setCurrentRow(-1);
  // }

  // updateDays(formData, successAddedWorkinstructions) {
  //   const days = JSON.parse(JSON.stringify(formData));
  //   const allNull = Object.values(days).every(day => !day.starts_at && !day.ends_at);

  //   if (!allNull) {
  //     for (const work of successAddedWorkinstructions) {
  //       const matchingDayIndex = days.findIndex(day => day.date === work.date);
  //       if (matchingDayIndex !== -1) {
  //         days[matchingDayIndex] = work;
  //       }
  //     }

  //     for (const day of days) {
  //       if (!day.starts_at || !day.ends_at || !day.day_type_id) {
  //         day.id = null;
  //         day.autoFill = false;
  //       } else {
  //         day.dayType = this.workInsService.dayTypes.find(type => type.id === day.day_type_id);
  //       }
  //     }
  //   } else {
  //     for (const day in days) {
  //       if (day !== 'day6' && day !== 'day7') {
  //         days[day] = {
  //           starts_at: this.workInsService.defaultTimeInstructions.start,
  //           ends_at: this.workInsService.defaultTimeInstructions.end,
  //           day_type_id: this.workInsService.dayTypes[0]?.id,
  //           id: null,
  //           autoFill: true,
  //         };
  //       } else {
  //         days[day].id = null;
  //         days[day].autoFill = false;
  //       }
  //     }
  //   }

  //   return days;
  // }
  /**
   * Handles the click event when the save button is clicked.
   * Updates the single row using the work instruction service and updates the UI accordingly.
   */
  save() {
    this.workInsService.updateSingleRow(this.cell.data.id, this.getFormGroup().value)?.subscribe({
      next: res => {
        let days: any[] = JSON.parse(JSON.stringify(this.getFormGroup().value));
        let successAddedWorkinstructions = res.successAddedWorkinstructions;
        const data = res.data;
        if (data) {
          const starts_at = data.day_report?.workInstruction?.starts_at;
          const ends_at = data.day_report?.workInstruction?.ends_at;
          this.workInsService.workInstructionUpdater$.next({ starts_at, ends_at });
        }
        let flag = 0;
        const allNull = Object.values(days).every(day => day.starts_at === null && day.ends_at === null);
        if (!allNull || (allNull && successAddedWorkinstructions.length !== 0)) {
          for (const work of successAddedWorkinstructions) {
            for (const day in days) {
              if (work.date === days[day].date) {
                days[day] = work;
                break;
              }
            }
          }
          for (const day in days) {
            if (!(days[day]['starts_at'] && days[day]['ends_at'] && days[day]['day_type_id'])) {
              days[day]['id'] = null;
              days[day].autoFill = false;
            }
          }
        } else if (successAddedWorkinstructions.length == 0) {
          for (const day in days) {
            if (day !== 'day6' && day !== 'day7') {
              (days[day]['starts_at'] = this.workInsService.defaultTimeInstructions.start),
                (days[day]['ends_at'] = this.workInsService.defaultTimeInstructions.end),
                (days[day]['day_type_id'] = this.workInsService.dayTypes[0]?.id),
                (days[day]['id'] = null);
              days[day].autoFill = true;
              flag++;
            } else {
              days[day]['id'] = null;
              days[day].autoFill = false;
              flag++;
            }
          }
        }
        for (let day in days)
          if (typeof days[day]?.ends_at === 'number' && typeof days[day]?.starts_at === 'number') {
            days[day]['dayType'] = this.workInsService.dayTypes.find(type => type.id === days[day]?.day_type_id);
          }
        /**
         * NO:No found days not deleted
         */
        // if (daysNotDeleted.length === 0)
        //   {
        //       for (let day in days) {
        //     days[day]['dayType'] = this.workInsService.dayTypes.find(date => date.id === days[day]?.day_type_id);
        //     if (
        //       typeof days[day].starts_at !== 'number' &&
        //       typeof days[day].ends_at !== 'number' &&
        //       typeof days[day].day_type_id !== 'number'
        //     ) {
        //       flag++;
        //       days[day].id = null;
        //       days[day].autoFill = false;
        //     }
        //   }
        //   }

        //   /**
        //    *  YES: found days not deleted
        //    */
        // else {
        //   for (let i = 0; i < daysNotDeleted.length; i++) {
        //     const element = daysNotDeleted[i];
        //     let found = false;

        //     // Search for matching day
        //     for (let day in days) {
        //       days[day]['dayType'] = this.workInsService.dayTypes.find(date => date.id === days[day]?.day_type_id);
        //       if (element.id === days[day].id) {
        //         found = true;
        //         days[day].starts_at = element.starts_at;
        //         days[day].ends_at = element.ends_at;
        //         // days[day]['dayType'] = this.workInsService.dayTypes.find(type => element.day_type_id === type.id);
        //         days[day]['day_type_id'] = element.day_type_id;
        //         break; // Once found, no need to continue searching
        //       }
        //     }

        //     // If no matching day is found, perform operations for non-matching case
        //     if (!found) {
        //       for (let day in days) {
        //         if (
        //           typeof days[day].starts_at !== 'number' &&
        //           typeof days[day].ends_at !== 'number' &&
        //           typeof days[day].day_type_id !== 'number'
        //         ) {
        //           days[day]['dayType'] = this.workInsService.dayTypes.find(type => type.id === days[day]?.day_type_id);
        //           days[day].id = null;
        //           days[day].autoFill = false;
        //           break; // No need to continue looping once a match is found
        //         }
        //       }
        //     }
        //   }
        // }

        // //  let days: any[] = JSON.parse(JSON.stringify(this.getFormGroup().value));
        // let i = 0;
        // /**
        //  * this loop for update || Delete Work Instruction
        //  */
        // for (let day in days) {
        //   /**
        //    *  Return 1: successAddedWorkinstructions?.length !== 0
        //    */
        //   if (res.successAddedWorkinstructions?.length !== 0) {
        //     /**
        //      * Status update work instruction
        //      */
        //     if (
        //       typeof days[day]?.starts_at === 'number' &&
        //       typeof days[day]?.ends_at === 'number' &&
        //       typeof days[day]?.day_type_id === 'number'
        //     ) {
        //       days[day] = res.successAddedWorkinstructions[i];
        //       i++;
        //     }
        //     /**
        //      * Status delete work instruction
        //      */
        //     else {
        //       // days[day]['dayType'] = this.workInsService.dayTypes.find(type => type.id === days[day]?.day_type_id);
        //       days[day].id = null;
        //       days[day].autoFill = false;
        //     }
        //   }
        //   /**
        //    *  Return 0: delete all days => successAddedWorkinstructions=0
        //    */
        //   else {
        //     days[day]['dayType'] = this.workInsService.dayTypes.find(type => type.id === days[day]?.day_type_id);
        //     days[day].id = null;
        //     days[day].autoFill = false;
        //   }
        // }

        // this.getFormGroup().patchValue(days);

        /**
         * this loop update Set Day type after update
         * this.workInsService.dayTypes Return all dayTypes
         */

        let newObj = { ...this.cell.data, ...days, editMode: false, fieldBefore: flag < 7, workInsBug: false };
        this.getFormGroup().patchValue(newObj);
        this.cell.node.setData(newObj);
        this.cell.api.redrawRows({ rowNodes: [this.cell.node] });
        this.cellService.setCurrentRow(-1);
      },
      // error: () => {
      //   this.cell.api.deselectAll();
      //   let newObj = { ...this.cell.data, editMode: false, workInsBug: false };
      //   this.cell.node.setData(newObj);
      //   this.cellService.setCurrentRow(-1);
      //   this.cell.api.redrawRows({ rowNodes: [this.cell.node] });
      //   this.getFormGroup().patchValue(newObj);
      // },
    });
  }

  /**
   * Returns the form group associated with the cell.
   * @returns {UntypedFormGroup} - The form group.
   */
  getFormGroup() {
    let formArray = this.cell?.context?.formArray.controls;
    return formArray[this.cell?.rowIndex] as UntypedFormGroup;
  }

  /**
   * Handles the click event when the close button is clicked.
   * Deselects all rows, updates the data, and resets the current row in the cell service.
   */
  close() {
    this.cell.api.deselectAll();
    let newObj = { ...this.cell.data, editMode: false, workInsBug: false };
    this.cell.node.setData(newObj);
    this.cellService.setCurrentRow(-1);
    this.cell.api.redrawRows({ rowNodes: [this.cell.node] });
    this.getFormGroup().patchValue(newObj);
  }
}
