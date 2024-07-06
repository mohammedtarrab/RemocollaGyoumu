import { DateEdit } from '../interfaces/date.interface';

export interface Work {
  project_name: string;
  role: string;
  responsibilities: string;
  start: DateEdit;
  end: DateEdit;
}
