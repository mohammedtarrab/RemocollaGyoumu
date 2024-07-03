import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FillInContractService } from 'src/app/modules/employee-contract-management/services/fill-in-contract.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { FillinContractDialogComponent } from 'src/app/modules/employee-contract-management/dialogs/fill-in-contract/fill-in-contract-dialog.component';
import { switchMap } from 'rxjs';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  template: `
    <div class="action-editing">
      <mat-icon
        svgIcon="colored_generate"
        (click)="generateContract()"
        class="action-editing"
        [ngStyle]="{ opacity: parent?.isOld ? 0.6 : 1 }"
        [matTooltip]="
          !parent?.isOld
            ? (accessTranslation + '.generate-contract' | translate)
            : ('employee-contract-management.previous-year' | translate)
        "></mat-icon>
    </div>
  `,
})
export class GenerateContractCell implements ICellRendererAngularComp {
  public cell?: ICellRendererParams;
  public parent;
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.unContractedList;

  constructor(
    private router: Router,
    private contractService: FillInContractService,
    private diloag: DialogService
  ) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
    this.parent = this.cell.context.parent;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cell = params;
    return true;
  }

  generateContract() {
    if (this.parent.isOld) return;
    this.contractService
      .generateContract(this.cell.data.id, this.cell.context.parent.paginationConfig.year)
      .pipe(
        switchMap(res => {
          return this.diloag.openDialog(FillinContractDialogComponent, {
            size: 's',
            data: {
              ...res.employee,
              contractId: res.id,
            },
          });
        })
      )
      .subscribe(res => {
        if (res) {
          this.router.navigate([
            `/${availableRoutes.layout}/${availableRoutes.employeeContractManagement}/${availableRoutes.contractList}/${availableRoutes.fillInContract}/${availableRoutes.fillInContractPage1}/${res}`,
          ]);
        } else {
          this.cell.api.applyTransaction({ remove: [this.cell.data] });
        }
      });
  }
}
