import { Pipe, PipeTransform } from '@angular/core';
/** For viewing japanese full name (Kanji + Katakana) */
@Pipe({
  name: 'nameJapan',
})
export class NameJapanPipe implements PipeTransform {
  transform(value: any) {
    if (value?.nameKanji && (value?.nameFamilyKanji || value?.familyNameKanji))
      return (value?.nameFamilyKanji ? value?.nameFamilyKanji : value?.familyNameKanji) + ' ' + value.nameKanji;
    if (!value || !value.name_kanji || !value.name_family_kanji) return '';
    return value.name_family_kanji + ' ' + value.name_kanji;
  }
}
