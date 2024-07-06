import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs/operators';
import { ChatService } from '../../services/chat.service';

/**
 * Component representing the chats history.
 */
@Component({
  selector: 'm18-chat-history',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss'],
})
export class ChatComponent implements OnInit {
  /** Observable containing chat list data. */
  chatList$;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private chatService: ChatService
  ) {}

  /**
   * Lifecycle hook called after component initialization.
   */
  ngOnInit(): void {
    this.chatList$ = this.chatService.getChatList().pipe(map(res => res.data));
  }

  /**
   * Navigates to the discussions page with a specific chat ID.
   */
  getDiscussions() {
    this.router.navigate(['10'], { relativeTo: this.route });
  }
}
