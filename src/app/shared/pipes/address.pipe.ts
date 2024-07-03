import { Pipe, PipeTransform } from '@angular/core';
import { Address } from 'src/app/modules/employee-profile-management/components/employee-personal-details/interfaces/address.interface';
/** For Viewing japanese address shape. */

@Pipe({
  name: 'addressShow',
})
export class AddressPipe implements PipeTransform {
  transform(value: Address, noZip: boolean = false): string {
    if (!value || !value.zip_code) return '';
    const zipCodePart = noZip ? '' : `〒 ${value.zip_code} `;
    const addressPart = `${value.prefecture || ''} ${value.city || ''} ${value.town_building_number || ''}`;
    return zipCodePart + addressPart;
  }
}
