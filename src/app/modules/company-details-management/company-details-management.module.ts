import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompanyDetailsManagementComponent } from './company-details-management.component';
import { CompanyDetailsManagementRoutingModule } from './company-details-management-routing.module';
import { CompanyDetailsComponent } from './components/company-details/company-details.component';
import { CompanyDetailsCardComponent } from './components/company-details/company-details-card/company-details-card.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { CompanyDetailsCardEditComponent } from './components/company-details/company-details-card/company-details-card-edit/company-details-card-edit.component';
import { CompanyStructureComponent } from './components/company-structure/company-structure.component';
import { CompanyDepartmentComponent } from './components/company-department/company-department.component';
import { CompanyDepartmentActionCell } from './shared/cell-renderers/company-department-action-cell';
import { AddCompanyDepartmentComponent } from './shared/dialogs/add-company-department/add-company-department.component';
import { EditCompanyDepartmentComponent } from './shared/dialogs/edit-company-department/edit-company-department.component';
import { AddNodeDialogComponent } from './shared/dialogs/add-node-dialog/add-node-dialog.component';
import { EditNodeDialogComponent } from './shared/dialogs/edit-node-dialog/edit-node-dialog.component';
import { DeleteNodeDialogComponent } from './shared/dialogs/delete-node-dialog/delete-node-dialog.component';
import { NgxGraphModule } from '@swimlane/ngx-graph';
import { HeaderCompanyDepartmentsCell } from './shared/cell-renderers/header-company-deparments-cell.component';

@NgModule({
  declarations: [
    CompanyDetailsManagementComponent,
    CompanyDetailsComponent,
    CompanyDetailsCardComponent,
    CompanyDetailsCardEditComponent,
    CompanyStructureComponent,
    CompanyDepartmentComponent,
    CompanyDepartmentActionCell,
    AddCompanyDepartmentComponent,
    EditCompanyDepartmentComponent,
    AddNodeDialogComponent,
    EditNodeDialogComponent,
    DeleteNodeDialogComponent,
    HeaderCompanyDepartmentsCell,
  ],
  imports: [CommonModule, SharedModule, CompanyDetailsManagementRoutingModule, NgxGraphModule],
  exports: [CompanyDetailsManagementRoutingModule, CompanyStructureComponent],
})
export class CompanyDetailsManagementModule {}
