import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeContractManagementRoutingModule } from './employee-contract-management-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { ContractListComponent } from './components/contract-list/contract-list.component';
import { ContractStatusCell } from './shared/cell-renderers/contract-status-cell';
import { ContractRegistrationCell } from './shared/cell-renderers/contract-registration-cell';
import { AddNewYearDialogComponent } from './dialogs/add-new-year-dialog/add-new-year-dialog.component';
import { FillInContractPage1Component } from './components/contract-list/fill-in-contract/fill-in-contract-page1/fill-in-contract-page1.component';
import { FillInContractPage2Component } from './components/contract-list/fill-in-contract/fill-in-contract-page2/fill-in-contract-page2.component';
import { ViewContractPage1Component } from './components/contract-list/view-contract/view-contract-page1/view-contract-page1.component';
import { EditContractPage1Component } from './components/contract-list/edit-contract/edit-contract-page1/edit-contract-page1.component';
import { ViewContractPage2Component } from './components/contract-list/view-contract/view-contract-page2/view-contract-page2.component';
import { EditContractPage2Component } from './components/contract-list/edit-contract/edit-contract-page2/edit-contract-page2.component';
import { ContractTemplateComponent } from './components/contract-template/contract-template.component';
import { ViewContractTemplatePage1Component } from './components/contract-template/view-contract-template/view-contract-template-page1/view-contract-template-page1.component';
import { EditContractTemplatePage1Component } from './components/contract-template/edit-contract-template/edit-contract-template-page1/edit-contract-template-page1.component';
import { PreviewContractTemplatePage1Component } from './components/contract-template/preview-contract-template/preview-contract-template-page1/preview-contract-template-page1.component';
import { EditContractTemplatePage2Component } from './components/contract-template/edit-contract-template/edit-contract-template-page2/edit-contract-template-page2.component';
import { ViewContractTemplatePage2Component } from './components/contract-template/view-contract-template/view-contract-template-page2/view-contract-template-page2.component';
import { PreviewContractTemplatePage2Component } from './components/contract-template/preview-contract-template/preview-contract-template-page2/preview-contract-template-page2.component';
import { ContractMenuHeaderCell } from './shared/cell-renderers/contract-menu-cell';
import { ChangeContractStatusDialog } from './dialogs/change-contract-status-dialog/change-contract-status-dialog.component';
import { UncontractedListComponent } from './components/uncontracted-list/uncontracted-list.component';
import { UncontractedHeaderCell } from './components/uncontracted-list/ag-grid/cellRenderer/list-header';
import { GenerateContractCell } from './components/uncontracted-list/ag-grid/cellRenderer/generate-cell.component';
import { FillinContractDialogComponent } from './dialogs/fill-in-contract/fill-in-contract-dialog.component';
import { GenerateContractsDialogComponent } from './dialogs/generate-contracts/generate-contracts-dialog.component';
import { EditTemplateDialogComponent } from './dialogs/edit-template/edit-template-dialog.component';

@NgModule({
  declarations: [
    ContractListComponent,
    UncontractedListComponent,
    UncontractedHeaderCell,
    GenerateContractCell,
    ContractStatusCell,
    ContractRegistrationCell,
    AddNewYearDialogComponent,
    FillInContractPage1Component,
    FillInContractPage2Component,
    ViewContractPage1Component,
    EditContractPage1Component,
    ViewContractPage2Component,
    EditContractPage2Component,
    ContractTemplateComponent,
    ViewContractTemplatePage1Component,
    EditContractTemplatePage1Component,
    PreviewContractTemplatePage1Component,
    EditContractTemplatePage2Component,
    ViewContractTemplatePage2Component,
    PreviewContractTemplatePage2Component,
    ContractMenuHeaderCell,
    ChangeContractStatusDialog,
    FillinContractDialogComponent,
    GenerateContractsDialogComponent,
    EditTemplateDialogComponent,
  ],
  imports: [CommonModule, SharedModule, EmployeeContractManagementRoutingModule],
  exports: [],
})
export class EmployeeContractManagementModule {}
