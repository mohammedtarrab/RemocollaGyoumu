import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AttendanceManagementRoutingModule } from './attendance-management-routing.module';
import { AttendanceListComponent } from './components/attendance-list/attendance-list.component';
import { AttendanceMenuHeaderCell } from './components/attendance-list/ag-grid-list/cellRenderer/attendance-menu-header';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  declarations: [AttendanceListComponent, AttendanceMenuHeaderCell],
  imports: [CommonModule, AttendanceManagementRoutingModule, SharedModule],
})
export class AttendanceManagementModule {}
