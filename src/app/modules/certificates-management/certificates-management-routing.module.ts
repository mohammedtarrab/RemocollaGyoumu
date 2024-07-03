import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CertificatesListComponent } from './components/certificates-list/certificates-list.component';
import { ToBeExpiredListComponent } from './components/to-be-expired-list/to-be-expired-list.component';
import { CertificateSettingsComponent } from './components/certificate-settings/certificate-settings.component';
import { CertificatesMatrixComponent } from './components/certificate-matrix/certificates-matrix.component';
import { CertificateDetailsComponent } from './components/certificates-list/components/certificate-details/certificate-details.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: availableRoutes.certificatesList,
    pathMatch: 'full',
  },
  {
    path: availableRoutes.certificatesList,
    data: { breadcrumb: '' },
    children: [
      {
        path: '',
        data: { breadcrumb: availableRoutes.certificatesList },
        component: CertificatesListComponent,
      },
      {
        path: availableRoutes.certificateDetails + '/:id',
        data: { breadcrumb: availableRoutes.certificateDetails },
        component: CertificateDetailsComponent,
      },
    ],
  },
  {
    path: availableRoutes.toBeExpiredList,
    data: { breadcrumb: availableRoutes.toBeExpiredList },
    component: ToBeExpiredListComponent,
  },
  {
    path: availableRoutes.certificatesMatrix,
    data: { breadcrumb: availableRoutes.certificatesMatrix },
    component: CertificatesMatrixComponent,
  },
  {
    path: availableRoutes.certificateSettings,
    data: { breadcrumb: availableRoutes.certificateSettings },
    component: CertificateSettingsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CertificatesManagementRoutingModule {}
