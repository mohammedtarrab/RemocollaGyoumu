import { NgModule } from '@angular/core';
import { CertificateMatrixHeaderCell } from './shared/cell-renderers/certificate-matrix-cell';
import { ToBeExpiredListHeaderCell } from './shared/cell-renderers/to-be-expired-list-cell';
import { CertificatesListHeaderCell } from './shared/cell-renderers/certificates-list-cell';
import { AssignMultipleCertificatesDialog } from './shared/dialogs/assign-multiple-certificates/assign-multiple-certificates.dialog';
import { UnassignEmployeeDialog } from './shared/dialogs/unassign-employee/unassign-employee.dialog';
import { AddCertificateSubCategoryDialog } from './shared/dialogs/add-certificate-sub-category/add-certificate-sub-category.dialog';
import { EditCertificateSubCategoryDialog } from './shared/dialogs/edit-certificate-sub-category/edit-certificate-sub-category.dialog';
import { EditCertificateCategoryDialog } from './shared/dialogs/edit-certificate-category/edit-certificate-category.dialog';
import { AddCategoryDialog } from './shared/dialogs/add-category/add-category.dialog';
import { RenewCertificateDialog } from './shared/dialogs/renew-certificate/renew-certificate.dialog';
import { AssignCertificateDialog } from './shared/dialogs/assign-certificate/assign-certificate.dialog';
import { AddCertificateDialog } from './shared/dialogs/add-certificate/add-certificate.dialog';
import { SharedModule } from 'src/app/shared/shared.module';
import { CertificatesManagementRoutingModule } from './certificates-management-routing.module';
import { CertificatesListComponent } from './components/certificates-list/certificates-list.component';
import { CertificatesListActionsComponent } from './shared/cell-renderers/certificates-list-actions/certificates-list-actions.component';
import { ToBeExpiredListComponent } from './components/to-be-expired-list/to-be-expired-list.component';
import { ToBeExpiredListActionsComponent } from './shared/cell-renderers/to-be-expired-list-actions/to-be-expired-list-actions';
import { CertificateSettingsComponent } from './components/certificate-settings/certificate-settings.component';
import { CategoryCardComponent } from './components/certificate-settings/category-card/category-card.component';
import { CertificatesMatrixComponent } from './components/certificate-matrix/certificates-matrix.component';
import { CertificateDetailsComponent } from './components/certificates-list/components/certificate-details/certificate-details.component';
import { CertificateDetailsActionsComponent } from './shared/cell-renderers/certificate-details-actions/certificate-details-actions.component';
import { EditEmployeeCertificateDialog } from './shared/dialogs/edit-employee-certificate/edit-employee-certificate.dialog';
import { CertificateHeaderCellComponent } from './shared/cell-renderers/certificate-matrix-header-cell/certificate-matrix-header-cell.component';
import { AssignMultipleComponent } from './shared/components/assign-multiple/assign-multiple.component';
import { ToBeExpiredRemainingDaysCell } from './shared/cell-renderers/to-be-expired-remaining-days-cell/to-be-expired-remaining-days-cell';
import { ValidityYearsCell } from './shared/cell-renderers/validity-years-cell/validity-years-cell';
import { CertificateMatrixStatusesComponent } from './shared/cell-renderers/certificate-matrix-statuses/certificate-matrix-statuses.component';
import { EmployeeSearchComponent } from './shared/components/employee-search/employee-search.component';
@NgModule({
  declarations: [
    CertificateMatrixHeaderCell,
    CertificateMatrixStatusesComponent,
    ValidityYearsCell,
    ToBeExpiredRemainingDaysCell,
    ToBeExpiredListHeaderCell,
    CertificatesListHeaderCell,
    AssignMultipleCertificatesDialog,
    UnassignEmployeeDialog,
    AddCertificateSubCategoryDialog,
    EditCertificateSubCategoryDialog,
    EditCertificateCategoryDialog,
    AddCategoryDialog,
    RenewCertificateDialog,
    EditEmployeeCertificateDialog,
    AssignCertificateDialog,
    AddCertificateDialog,
    CertificatesListComponent,
    CertificatesListActionsComponent,
    CertificateDetailsComponent,
    ToBeExpiredListComponent,
    ToBeExpiredListActionsComponent,
    CertificateSettingsComponent,
    CategoryCardComponent,
    CertificatesMatrixComponent,
    CertificateDetailsActionsComponent,
    CertificateHeaderCellComponent,
    AssignMultipleComponent,
    EmployeeSearchComponent,
  ],
  imports: [SharedModule, CertificatesManagementRoutingModule],
  exports: [],
})
export class CertificatesManagementModule {}
