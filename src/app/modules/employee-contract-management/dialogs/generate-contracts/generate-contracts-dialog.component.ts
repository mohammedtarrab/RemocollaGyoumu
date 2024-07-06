import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { FillInContractService } from '../../services/fill-in-contract.service';
/**
 * Component representing the "Generate Contracts" dialog for Employee contract management.
 * This dialog allows Contracts Manager to generate contracts based on specific filter criteria.
 */
@Component({
  selector: 'm3-generate-contracts-dialog',
  templateUrl: './generate-contracts-dialog.component.html',
  styleUrls: ['./generate-contracts-dialog.component.scss'],
})
export class GenerateContractsDialogComponent {
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.unContractedList;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<GenerateContractsDialogComponent>,
    private contractService: FillInContractService,
    public translate: TranslateService
  ) {}

  /**
   * Method triggered when the user clicks the "Generate" button.
   * Calls the contract service to generate contracts based on the provided filter data and year.
   * Closes the dialog if the generation is successful.
   */
  public generate(): void {
    this.contractService.generateContracts(this.data.filterData, this.data.year).subscribe({
      next: () => {
        this.dialogRef.close(true);
      },
    });
  }

  /**
   * Method triggered when the user clicks the "Cancel" button.
   * Closes the dialog without generating contracts.
   */
  public cancel(): void {
    this.dialogRef.close();
  }
}
