import { DateEdit } from '../interfaces/date.interface';

export interface FamilyDetails {
  relationship: string;
  name_kanji: string;
  name_katakana: string;
  grade_in_school: DateEdit;
  date_of_birth: DateEdit;
  gender: number;
  is_social_insurance: boolean;
}
