import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SalaryManagementRoutingModule } from './salary-management-routing.module';

import { SalaryListComponent } from './components/salary-list/salary-list.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { SalaryGridComponent } from './components/salary-list/ag-grid/salary-list.grid';
import { EditSalaryDetailsComponent } from './components/salary-details/edit/edit-salary-details.component';
import { ViewSalaryDetailsComponent } from './components/salary-details/view/view-salary-details.component';
import { SalaryDetailsComponent } from './components/salary-details/salary-details.component';
import { SalaryEditCell } from './components/salary-list/ag-grid/cellRenderer/edit-icon.component';
import { SalaryMenuHeaderCell } from './components/salary-list/ag-grid/cellRenderer/salary-menu-header';
import { RangeDatePipe } from 'src/app/shared/pipes/date-range.pipe';

@NgModule({
  declarations: [
    SalaryListComponent,
    SalaryGridComponent,
    EditSalaryDetailsComponent,
    ViewSalaryDetailsComponent,
    SalaryDetailsComponent,
    SalaryEditCell,
    SalaryMenuHeaderCell,
  ],
  imports: [CommonModule, SharedModule, SalaryManagementRoutingModule],
  exports: [],
})
export class SalaryManagementModule {}
