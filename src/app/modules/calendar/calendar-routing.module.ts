import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CalendarComponent } from './components/calendar.component';

const routes: Routes = [
  {
    path: '',
    data: { breadcrumb: '' },
    children: [
      {
        path: '',
        data: { breadcrumb: '' },
        component: CalendarComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CalendarRoutingModule {}
