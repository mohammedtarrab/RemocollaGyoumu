import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';
/**
 * Custom directive for creating tooltips on elements.
 */
@Directive({
  selector: '[tooltip]',
})
export class TooltipDirective {
  /**
   * The content of the tooltip.
   */
  @Input() tooltipContent: string;

  /**
   * Whether to always show the tooltip or only on hover.
   */
  @Input() alwaysShow: boolean = false;

  /**
   * The position of the tooltip relative to the element.
   */
  @Input() tooltipPosition: 'top' | 'bottom' | 'left' | 'right' = 'bottom';

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  /**
   * HostListener for the 'pointerenter' event on the host element.
   * Shows the tooltip on hover if not set to always show.
   */
  @HostListener('pointerenter') onMouseEnter() {
    if (this.tooltipContent && !this.alwaysShow) {
      this.showTooltip();
    }
  }

  /**
   * HostListener for the 'pointerleave' event on the host element.
   * Hides the tooltip on mouse leave if not set to always show.
   */
  @HostListener('pointerleave') onMouseLeave() {
    if (!this.alwaysShow) this.hideTooltip();
  }

  /**
   * Displays the tooltip element.
   */
  private showTooltip() {
    const tooltip = this.renderer.createElement('div');
    const text = this.renderer.createText(this.tooltipContent);
    this.el.nativeElement.style.position = 'relative';
    this.renderer.appendChild(tooltip, text);
    this.renderer.addClass(tooltip, 'tooltip');
    this.renderer.addClass(tooltip, `tooltip-${this.tooltipPosition}`);
    this.renderer.appendChild(this.el.nativeElement, tooltip);
  }

  /**
   * Hides all tooltip elements associated with the host element.
   */
  private hideTooltip() {
    const tooltips = this.el.nativeElement.getElementsByClassName('tooltip');
    for (let tooltip of tooltips) {
      this.renderer.removeChild(this.el.nativeElement, tooltip);
    }
  }
}
