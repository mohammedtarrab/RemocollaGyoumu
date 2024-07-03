import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { Subscription } from 'rxjs';
import { ChatService } from '../../../services/chat.service';
import { map } from 'rxjs/operators';

/**
 * Component representing the chat discussions list.
 */
@Component({
  selector: 'm18-chat-discussions-list',
  templateUrl: './discussions-list.component.html',
  styleUrls: ['./discussions-list.component.scss'],
})
export class ChatDiscussionsComponent implements OnInit, OnDestroy {
  /** Subscription for route parameter changes. */
  sub: Subscription;

  /** Observable containing discussions data. */
  discussions$;

  /** ViewChild decorator for file drop element. */
  @ViewChild('drop') drop;

  /** Array of files selected for upload. */
  files: File[] = [];

  /** Flag indicating whether to display the file upload view. */
  view = false;

  /** Subject of the discussion. */
  subject = '';

  constructor(
    private route: ActivatedRoute,
    private cdk: ChangeDetectorRef,
    private chatService: ChatService
  ) {
    this.sub = this.route.params.subscribe(s => {
      this.discussions$ = this.chatService.getDiscussions('chat', +s['id']).pipe(map(res => res.data));
    });
  }

  /** Lifecycle hook called after component initialization. */
  ngOnInit(): void {}

  /**
   * Handles file added event.
   * @param {any} event - The file added event.
   */
  onFileAdded(event) {}

  /**
   * Handles file selection event.
   * @param {any} event - The file selection event.
   */
  onSelect(event) {
    this.view = true;
    this.files.push(...event.addedFiles);
  }

  /**
   * Handles file upload event.
   * @param {any} $event - The file upload event.
   */
  upload($event) {}

  /**
   * Handles file removal event.
   * @param {any} event - The file removal event.
   */
  onRemove(event) {
    this.files.splice(this.files.indexOf(event), 1);
    if (this.files.length === 0) this.view = false;
  }

  /**
   * Opens the file selection view.
   */
  open() {
    this.view = true;
    this.cdk.detectChanges();
    this.drop.showFileSelector();
  }

  /**
   * Handles drag-over event.
   * @param {Event} e - The drag-over event.
   */
  onDragOver(e) {
    e.preventDefault();
    this.view = true;
  }

  /**
   * Creates a discussion.
   */
  createDiscussion() {
    let form = new FormData();
    this.files.forEach((file, index) => {
      form.append(`files[${index}]`, file);
    });
    form.append('subject', this.subject);
    this.chatService.createDiscussion('chat', 1, form).subscribe(res => {
      this.view = false;
    });
  }

  /** Lifecycle hook called before component destruction. */
  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
