import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { OvertimeManagementRoutingModule } from './overtime-management-routing.module';
import { OvertimeListComponent } from './components/overtime-list/overtime-list.component';
import { OvertimeActionsCell } from './shared/cell-renderer/overtime-actions-cell';
import { ViewOvertimeComponent } from './components/overtime-details/view-overtime/view-overtime.component';
import { EditOvertimeComponent } from './components/overtime-details/edit-overtime/edit-overtime.component';
import { FillInOvertimeComponent } from './components/overtime-details/fill-in-overtime/fill-in-overtime.component';
import { OvertimeDetailsComponent } from './components/overtime-details/overtime-details.component';
import { OvertimeMenuHeaderCell } from './shared/cell-renderer/overtime-menu-header-cell';
import { OvertimeHeaderCell } from './shared/cell-renderer/overtime-header-cell';
import { OvertimeConfirmedCell } from './shared/cell-renderer/overtime-confirmed-cell';
import { HeaderTotalOTCell } from './shared/cell-renderer/header-total-ot.cell';
import { HourViewerComponent } from './shared/cell-renderer/hour-viewer.component';

@NgModule({
  declarations: [
    OvertimeConfirmedCell,
    OvertimeHeaderCell,
    OvertimeListComponent,
    OvertimeActionsCell,
    EditOvertimeComponent,
    FillInOvertimeComponent,
    ViewOvertimeComponent,
    OvertimeDetailsComponent,
    OvertimeMenuHeaderCell,
    HeaderTotalOTCell,
    HourViewerComponent
  ],
  imports: [SharedModule, OvertimeManagementRoutingModule],
  exports: [],
})
export class OvertimeManagementModule {}
