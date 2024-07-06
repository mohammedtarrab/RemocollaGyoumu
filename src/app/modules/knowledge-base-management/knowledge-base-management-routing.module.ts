import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { KnowledgeBaseManagementComponent } from './components/knowledge-base-management.component';

const routes: Routes  = [
  {
    path: '',
    data: { breadcrumb: '' },
    children: [
      {
        path: '',
        data: { breadcrumb: '' },
        component: KnowledgeBaseManagementComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})

export class KnowledgeBaseManagementRoutingModule {}
