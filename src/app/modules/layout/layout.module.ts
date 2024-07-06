import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutRoutingModule } from './layout-routing.module';
import { LayoutComponent } from './components/root/layout.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { MaterialModule } from '../../shared/material.module';
import { TranslateModule } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatTabsModule } from '@angular/material/tabs';
import { MatListModule } from '@angular/material/list';

@NgModule({
  declarations: [LayoutComponent, SidebarComponent, NavbarComponent],
  imports: [
    CommonModule,
    LayoutRoutingModule,
    MaterialModule,
    TranslateModule,
    SharedModule,
    MatTabsModule,
    MatListModule,
  ],
  exports: [LayoutRoutingModule, MaterialModule, TranslateModule, SharedModule, MatTabsModule, MatListModule],
  providers: [],
})
export class LayoutModule {}
