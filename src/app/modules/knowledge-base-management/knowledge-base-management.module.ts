import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { KnowledgeBaseManagementRoutingModule } from './knowledge-base-management-routing.module';
import { KnowledgeBaseManagementComponent } from './components/knowledge-base-management.component';

@NgModule({
  declarations: [KnowledgeBaseManagementComponent],
  imports: [
    SharedModule,
    KnowledgeBaseManagementRoutingModule,
  ],
  exports: [],
})
export class KnowledgeBaseManagementModule {}
