import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { ChatRoutingModule } from './chat-routing.module';
import { ChatComponent } from './components/chat/chat.component';
import { WorkspaceComponent } from './components/workspace/workspace.component';
import { ChatDiscussionsComponent } from './components/chat/discussions-list/discussions-list.component';
import { DiscussionComponent } from './shared/components/discussion/discussion.component';
import { NgxDropzoneModule } from 'ngx-dropzone';
@NgModule({
  declarations: [ChatComponent, WorkspaceComponent, ChatDiscussionsComponent, DiscussionComponent],
  imports: [SharedModule, ChatRoutingModule, NgxDropzoneModule],
  exports: [],
})
export class ChatModule {}
