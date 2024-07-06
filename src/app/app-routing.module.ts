import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from './core/constants/routes';
import { AuthGuard } from './core/guards/authentication.guard';

const routes: Routes = [
  { path: '', redirectTo: availableRoutes.layout, pathMatch: 'full' },
  {
    path: availableRoutes.layout,
    data: { breadcrumb: '' },
    loadChildren: () => import('./modules/layout/layout.module').then(m => m.LayoutModule),
    canActivate: [AuthGuard],
  },
  {
    path: availableRoutes.auth,
    loadChildren: () => import('./modules/auth/auth.module').then(m => m.AuthModule),
    canActivate: [AuthGuard],
  },
  { path: '**', redirectTo: availableRoutes.layout },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}