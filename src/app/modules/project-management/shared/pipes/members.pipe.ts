import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'membersFilter',
})
export class MembersFilterPipe implements PipeTransform {
  transform(items: any[], filterValue: string): any {
    const searchRegex = new RegExp(filterValue, 'gi');
    return items.filter(item => searchRegex.test(item.name));
  }
}
