import { Component, Input, OnInit } from '@angular/core';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { WindowService } from 'src/app/shared/services/window.service';
import { Discussion } from '../../../interfaces/discussion.interface';

/**
 * Component representing a discussion item.
 */
@Component({
  selector: 'app-discussion',
  templateUrl: './discussion.component.html',
  styleUrls: ['./discussion.component.scss'],
})
export class DiscussionComponent implements OnInit {
  /** Not implement yet */
  @Input('reverse') reverse;

  /** The discussion data. */
  @Input('discussion') discussion: Discussion;

  /** Counter for navigation within discussions. */
  count = 0;

  /** The subject of the discussion. */
  subject = '';

  constructor(
    private windowService: WindowService,
    private dialogService: DialogService
  ) {}

  /**
   * Moves to the previous discussion.
   */
  right() {
    this.count--;
  }

  /**
   * Moves to the next discussion.
   */
  left() {
    this.count++;
  }

  /**
   * Downloads a file associated with the discussion.
   * @param {number} id - The ID of the file.
   * @param {string} filename - The filename.
   */
  download(id: number, filename: string) {
    this.windowService.download(id, filename);
  }

  /**
   * Opens an image in the image viewer dialog.
   * @param {string} url - The URL of the image.
   */
  openImage(url) {}

  open() {}

  createDiscussion() {}

  createReply() {}

  ngOnInit(): void {}
}
