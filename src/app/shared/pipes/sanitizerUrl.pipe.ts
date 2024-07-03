import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
/**
 * For sanitizing URLs to prevent cross-site scripting (XSS) attacks.
 * @example
 * <img [src]="userInput | sanitizerUrl">
 */

@Pipe({
  name: 'sanitizerUrl',
})
export class SanitizerUrlPipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}

  transform(value: string | File): SafeUrl | string {
    if (value instanceof File && value.type.includes('image'))
      return this.sanitizer.bypassSecurityTrustUrl(URL.createObjectURL(value));
    return typeof value === 'string' ? this.sanitizer.bypassSecurityTrustUrl(value) : '';
  }
}
