import { Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

/**
 * Custom Angular pipe for filtering an array of sidebar modules based on a search value.
 * @param {any} value - The array to be filtered.
 * @param {string} searchTerm - The search term to filter the array.
 * @returns {any[]} - The filtered array based on the search term.
 */
@Pipe({
  name: 'filterPipe',
})
export class FilterPipe implements PipeTransform {
  constructor(private translate: TranslateService) {}

  /**
   * Transforms an array by filtering it based on a search term.
   * @param {any} value - The array to be filtered.
   * @param {string} searchTerm - The search term to filter the array.
   * @returns {any[]} - The filtered array based on the search term.
   */
  transform(value: any, searchTerm: string): any {
    if (!searchTerm) return value;
    /** The filtering is performed on both the main sections and the child sections of each item(module) in the array. */
    const filteredArr = value.filter(item => {
      const mainTitle = this.translate.instant(item.name + '.title').toLowerCase();
      const isMainTitleMatch = mainTitle.includes(searchTerm.toLowerCase());

      const isChildMatch = item.children.some(child => {
        const childTitle = this.translate.instant(item.name + '.' + child.name).toLowerCase();
        return childTitle.includes(searchTerm.toLowerCase());
      });

      return isMainTitleMatch || isChildMatch;
    });

    return filteredArr;
  }
}
