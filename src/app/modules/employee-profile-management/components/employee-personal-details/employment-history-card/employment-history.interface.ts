import { DateEdit } from '../interfaces/date.interface';

export interface EmploymentHistory {
  id?: number;
  company_name: string;
  department: string;
  joining_date: DateEdit;
  resigning_date: DateEdit;
}
