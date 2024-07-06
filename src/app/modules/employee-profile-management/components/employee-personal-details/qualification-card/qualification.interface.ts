import { DateEdit } from '../interfaces/date.interface';

export interface Qualification {
  qualification_number: number;
  title: string;
  acquisition_date: DateEdit;
  renewal_date: DateEdit;
}
