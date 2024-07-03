import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChatComponent } from './components/chat/chat.component';
import { ChatDiscussionsComponent } from './components/chat/discussions-list/discussions-list.component';

const routes: Routes = [
  {
    path: '',
    data: { breadcrumb: '' },

    children: [
      {
        path: '',
        component: ChatComponent,
        data: { breadcrumb: '' },
        children: [
          {
            path: ':id',
            component: ChatDiscussionsComponent,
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
export class ChatRoutingModule {}
