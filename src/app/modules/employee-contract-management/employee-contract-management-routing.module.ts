import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ContractListComponent } from './components/contract-list/contract-list.component';
import { EditContractPage1Component } from './components/contract-list/edit-contract/edit-contract-page1/edit-contract-page1.component';
import { EditContractPage2Component } from './components/contract-list/edit-contract/edit-contract-page2/edit-contract-page2.component';
import { FillInContractPage1Component } from './components/contract-list/fill-in-contract/fill-in-contract-page1/fill-in-contract-page1.component';
import { FillInContractPage2Component } from './components/contract-list/fill-in-contract/fill-in-contract-page2/fill-in-contract-page2.component';
import { ViewContractPage1Component } from './components/contract-list/view-contract/view-contract-page1/view-contract-page1.component';
import { ViewContractPage2Component } from './components/contract-list/view-contract/view-contract-page2/view-contract-page2.component';
import { EditContractTemplatePage1Component } from './components/contract-template/edit-contract-template/edit-contract-template-page1/edit-contract-template-page1.component';
import { EditContractTemplatePage2Component } from './components/contract-template/edit-contract-template/edit-contract-template-page2/edit-contract-template-page2.component';
import { PreviewContractTemplatePage1Component } from './components/contract-template/preview-contract-template/preview-contract-template-page1/preview-contract-template-page1.component';
import { PreviewContractTemplatePage2Component } from './components/contract-template/preview-contract-template/preview-contract-template-page2/preview-contract-template-page2.component';
import { ViewContractTemplatePage1Component } from './components/contract-template/view-contract-template/view-contract-template-page1/view-contract-template-page1.component';
import { ViewContractTemplatePage2Component } from './components/contract-template/view-contract-template/view-contract-template-page2/view-contract-template-page2.component';
import { UncontractedListComponent } from './components/uncontracted-list/uncontracted-list.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'contract-list',
    pathMatch: 'full',
  },
  {
    path: '',
    data: { breadcrumb: '' },
    children: [
      {
        path: 'contract-list',
        data: { breadcrumb: 'contract-list' },
        children: [
          { path: '', data: { breadcrumb: '' }, component: ContractListComponent },
          {
            path: availableRoutes.fillInContract,
            data: { breadcrumb: '' },
            children: [
              {
                path: availableRoutes.fillInContractPage1 + '/:id',
                data: { breadcrumb: 'fill-in-contract' },
                component: FillInContractPage1Component,
              },
              {
                path: availableRoutes.fillInContractPage2 + '/:id',
                data: { breadcrumb: 'fill-in-contract' },
                component: FillInContractPage2Component,
              },
            ],
          },
          {
            path: availableRoutes.viewContract,
            data: { breadcrumb: '' },
            children: [
              {
                path: availableRoutes.viewContractPage1 + '/:id',
                data: { breadcrumb: 'view-contract' },
                component: ViewContractPage1Component,
              },
              {
                path: availableRoutes.viewContractPage2 + '/:id',
                data: { breadcrumb: 'view-contract' },
                component: ViewContractPage2Component,
              },
            ],
          },
          {
            path: availableRoutes.editContract,
            data: { breadcrumb: '' },
            children: [
              {
                path: availableRoutes.editContractPage1 + '/:id',
                data: { breadcrumb: 'edit-contract' },
                component: EditContractPage1Component,
              },
              {
                path: availableRoutes.editContractPage2 + '/:id',
                data: { breadcrumb: 'edit-contract' },
                component: EditContractPage2Component,
              },
            ],
          },
        ],
      },
      {
        path: 'uncontracted-list',
        data: { breadcrumb: 'uncontracted-list' },
        component: UncontractedListComponent
      },
      {
        path: availableRoutes.contractTemplate,
        data: { breadcrumb: availableRoutes.contractTemplate },
        children: [
          {
            path: '',
            data: { breadcrumb: '' },
            component: ViewContractTemplatePage1Component,
          },
          {
            path: availableRoutes.viewContractTemplatePage2,
            data: { breadcrumb: '' },
            component: ViewContractTemplatePage2Component,
          },
          {
            path: availableRoutes.editContractTemplate,
            data: { breadcrumb: '' },
            children: [
              {
                path: availableRoutes.editContractTemplatePage1,
                data: { breadcrumb: 'edit-template' },
                component: EditContractTemplatePage1Component,
              },
              {
                path: availableRoutes.editContractTemplatePage2,
                data: { breadcrumb: 'edit-template' },
                component: EditContractTemplatePage2Component,
              },
            ],
          },
          {
            path: availableRoutes.previewContractTemplate,
            data: { breadcrumb: '' },
            children: [
              {
                path: availableRoutes.previewContractTemplatePage1,
                data: { breadcrumb: 'preview-template' },
                component: PreviewContractTemplatePage1Component,
              },
              {
                path: availableRoutes.previewContractTemplatePage2,
                data: { breadcrumb: 'preview-template' },
                component: PreviewContractTemplatePage2Component,
              },
            ],
          },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EmployeeContractManagementRoutingModule { }
