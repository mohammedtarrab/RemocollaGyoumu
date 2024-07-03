import { Pipe, PipeTransform } from '@angular/core';
/**
 * Custom Angular pipe for highlighting search text within a given string.
 * @param {string} text - The input text to be transformed.
 * @param {string} search - The search text to highlight within the input text.
 * @returns {string} - The transformed text with highlighted search occurrences.
 */
@Pipe({
  name: 'highlight',
})
export class HighlightPipe implements PipeTransform {
  transform(text: string, search: string): string {
    if (!search) return text;
    const pattern = new RegExp(`(${search})`, 'gi');
    return text.replace(pattern, '<mark>$1</mark>');
  }
}
