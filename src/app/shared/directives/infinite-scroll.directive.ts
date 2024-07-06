import { Directive, HostListener, EventEmitter, Output } from '@angular/core';
/**
 * Custom directive for handling infinite scroll events.
 */
@Directive({
  selector: '[infiniteScroll]',
})
export class InfiniteScrollDirective {
  /**
   * EventEmitter to emit the scroll position when the user scrolls near the bottom.
   */
  @Output() scrollPosition = new EventEmitter<number>();

  constructor() {}

  /**
   * HostListener for the 'scroll' event on the host element.
   * @param {Event} event - The scroll event.
   */
  @HostListener('scroll', ['$event'])
  onScroll(event: Event): void {
    const element = event.target as HTMLElement;

    /**
     * Check if the scroll position is near the bottom, and emit the scroll position.
     */
    if (this.isScrollNearBottom(element)) {
      this.scrollPosition.emit();
    }
  }

  /**
   * Checks if the scroll position is near the bottom of the element.
   * @param {HTMLElement} element - The HTML element.
   * @returns {boolean} - Returns true if the scroll position is near the bottom.
   */
  private isScrollNearBottom(element: HTMLElement): boolean {
    /**
     * Calculate the scroll percentage.
     */
    const scrollPercentage = (element.scrollTop / (element.scrollHeight - element.clientHeight)) * 100;

    /**
     * Adjust the threshold as needed. Default is 98%.
     */
    return scrollPercentage > 98;
  }
}
