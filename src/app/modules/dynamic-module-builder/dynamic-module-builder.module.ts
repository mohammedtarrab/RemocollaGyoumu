import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DynamicManagementRoutingModule } from './dynamic-module-builder-routing.module';
import { TablesListComponent } from './components/tables-list/tables-list.component';
import { TablesGridComponent } from './components/tables-list/ag-grid/tables-list.grid';
import { TableEditCell } from './components/tables-list/ag-grid/cellRenderer/edit-icon.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { TableDetailsComponent } from './components/table-details/table-details.component';
import { ValidationsComponent } from './dialogs/validations/validations.component';
import { ChoicesComponent } from './dialogs/choices/choices.component';

@NgModule({
  declarations: [
    TablesListComponent,
    TablesGridComponent,
    TableEditCell,
    TableDetailsComponent,
    ValidationsComponent,
    ChoicesComponent,
  ],
  // exports: [TablesListComponent, TablesGridComponent, TableEditCell],
  imports: [CommonModule, DynamicManagementRoutingModule, SharedModule],
})
export class DynamicModuleBuilderModule {}
