import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeProfileManagementRoutingModule } from './employee-profile-management-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { EmployeesListComponent } from './components/employees-list/employees-list.component';
import { EmployeeAddressBookComponent } from './components/employee-address-book/employee-address-book.component';
import { EmployeeInsuranceLedgerComponent } from './components/employee-insurance-ledger/employee-insurance-ledger.component';
import { EmployeePersonalDetailsComponent } from './components/employee-personal-details/employee-personal-details.component';
import { PersonalDetailsCardComponent } from './components/employee-personal-details/personal-details-card/personal-details-card.component';
import { InfoEditComponent } from './components/employee-personal-details/personal-details-card/edit-section/info.edit.component';
import { StateCellAction } from './components/employees-list/cellRenderer/employee-state.cell';
import { HeaderCell } from './shared/cellRenderer/header.component';
import { userCell } from './shared/cellRenderer/user.component';
import { ProfileHeaderCell } from './components/employees-list/cellRenderer/employee-header.cell';
import { EmployeeNumberCell } from './shared/cellRenderer/number.component';
import { SocialInsuranceComponent } from './components/employee-personal-details/social-insurance-card/social-insurance-card.component';
import { SocialEditComponent } from './components/employee-personal-details/social-insurance-card/edit-section/social.edit.component';
import { SalaryEditComponent } from './components/employee-personal-details/salary-bank-card/edit-section/salary.edit.component';
import { SalaryBankCardComponent } from './components/employee-personal-details/salary-bank-card/salary-bank-card.component';
import { FamilyDetailsCardComponent } from './components/employee-personal-details/family-details-card/family-details-card.component';
import { FamilyEditComponent } from './components/employee-personal-details/family-details-card/edit-section/family.edit.component';
import { EmploymentHistoryCardComponent } from './components/employee-personal-details/employment-history-card/employment-history-card.component';
import { HistoryEditComponent } from './components/employee-personal-details/employment-history-card/edit-section/history.edit.component';
import { AcademicBackgroundComponent } from './components/employee-personal-details/academic-background-card/academic-background.component';
import { AcademicEditComponent } from './components/employee-personal-details/academic-background-card/edit-section/academic.edit.component';
import { QualificationCardComponent } from './components/employee-personal-details/qualification-card/qualification-card.component';
import { QualificationEditComponent } from './components/employee-personal-details/qualification-card/edit-section/qualification.edit.component';
import { WorkExpertiseCardComponent } from './components/employee-personal-details/work-expertise-card/work-expertise-card.component';
import { WorkEditComponent } from './components/employee-personal-details/work-expertise-card/edit-section/work.edit.component';
import { EmployeeListener } from './components/employee-personal-details/employee-listener';
import { ResignDialog } from './components/employee-personal-details/personal-details-card/dialogs/resign/resign.dialog';
import { LeaveDialog } from './components/employee-personal-details/personal-details-card/dialogs/leave/leave.dialog';
import { EmploymentTypeCell } from './components/employees-list/cellRenderer/employment_type.component';
import { EmpDepartmentCell } from './components/employees-list/cellRenderer/department.cell';
import { EmpGenderCell } from './components/employees-list/cellRenderer/gender.cell';
import { EpmDateCell } from './shared/cellRenderer/date.component';
import { AddressCell } from './shared/cellRenderer/address.component';
import { BloodGroupComponent } from './shared/components/blood-group/blood-group.component';
import { EmpBloodCell } from './components/employees-list/cellRenderer/blood-group.cell';
@NgModule({
  declarations: [
    EmployeesListComponent,
    EmployeeAddressBookComponent,
    EmployeeInsuranceLedgerComponent,
    EmployeePersonalDetailsComponent,
    PersonalDetailsCardComponent,
    InfoEditComponent,
    StateCellAction,
    HeaderCell,
    userCell,
    ProfileHeaderCell,
    EmployeeNumberCell,
    SocialInsuranceComponent,
    SocialEditComponent,
    SalaryEditComponent,
    SalaryBankCardComponent,
    FamilyDetailsCardComponent,
    FamilyEditComponent,
    EmploymentHistoryCardComponent,
    HistoryEditComponent,
    AcademicBackgroundComponent,
    AcademicEditComponent,
    QualificationCardComponent,
    QualificationEditComponent,
    WorkExpertiseCardComponent,
    WorkEditComponent,
    EmploymentTypeCell,
    EmployeeListener,
    ResignDialog,
    LeaveDialog,
    EmpDepartmentCell,
    EmpGenderCell,
    EpmDateCell,
    AddressCell,
    BloodGroupComponent,
    EmpBloodCell,
  ],
  imports: [CommonModule, SharedModule, EmployeeProfileManagementRoutingModule],
  exports: [
    EmployeeProfileManagementRoutingModule,
    SharedModule,
    EmployeesListComponent,
    EmployeeAddressBookComponent,
    EmployeeInsuranceLedgerComponent,
    EmployeePersonalDetailsComponent,
    PersonalDetailsCardComponent,
    InfoEditComponent,
    StateCellAction,
    userCell,
    HeaderCell,
    ProfileHeaderCell,
    EmployeeNumberCell,
    SocialEditComponent,
    SalaryEditComponent,
    SalaryBankCardComponent,
    FamilyDetailsCardComponent,
    FamilyEditComponent,
    HistoryEditComponent,
    AcademicEditComponent,
    QualificationEditComponent,
    WorkEditComponent,
    EmploymentTypeCell,
    EmployeeListener,
    ResignDialog,
    LeaveDialog,
    EmpDepartmentCell,
    EmpGenderCell,
    AddressCell,
    EpmDateCell,
  ],
})
export class EmployeeProfileManagementModule {}
